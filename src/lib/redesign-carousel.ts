export interface RedesignCarouselOptions {
  count: number;
  initialIndex?: number;
  mobileCardRatio?: number;
  desktopVisibleCount?: 3 | 1;
  desktopCardRatio?: number;
  maxCardWidth?: number;
  desktopMaxCardWidth?: number;
  mobileGap?: number;
  desktopGap?: number;
  centerScale?: number;
  desktopCenterScale?: number;
  sideScale?: number;
  desktopSideScale?: number;
  sideOpacity?: number;
  autoPlay?: boolean;
  autoPlayIntervalMs?: number;
  autoPlayGlideMs?: number;
  onActiveIndexChange?: (index: number, direction: 'prev' | 'next') => void;
  onPositionChange?: (position: number, centerSlot: number) => void;
}

export interface RedesignCarouselController {
  prev: () => void;
  next: () => void;
  focusSlot: (vSlot: number) => void;
  getActiveIndex: () => number;
  destroy: () => void;
}

type EasingMode = 'easeInOut' | 'easeOut';

const HALF_SLOTS = 3;
const SLOT_OFFSETS = [-3, -2, -1, 0, 1, 2, 3] as const;

export function wrapIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

// Momentum-preserving deceleration for releasing a manual drag or swipe
function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

// Silky symmetric curve (50/50 sine + cubic) for zero-jerk automatic gliding & card clicks
function easeInOutSmooth(t: number): number {
  const sine = -(Math.cos(Math.PI * t) - 1) / 2;
  const cubic = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  return sine * 0.5 + cubic * 0.5;
}

function computeSlotMetrics(
  relativeOffset: number,
  centerScale: number,
  sideScale: number,
  sideOpacity: number,
) {
  const rawFocus = Math.max(0, 1 - Math.abs(relativeOffset));
  const focus = rawFocus * rawFocus * (3 - 2 * rawFocus);
  const scale = sideScale + (centerScale - sideScale) * focus;
  const opacity = sideOpacity + (1 - sideOpacity) * focus;
  const zIndex = 10 + Math.round(focus * 20);
  return { scale, opacity, zIndex };
}

function wireProgressiveImages(root: HTMLElement): void {
  const imgs = root.querySelectorAll<HTMLImageElement>('img[data-rp-img]');
  imgs.forEach((img) => {
    const wrap = img.closest<HTMLElement>('[data-rp-img-wrap]');
    const markLoaded = () => {
      img.classList.add('is-loaded');
      wrap?.classList.add('is-loaded');
    };
    const markError = () => {
      img.classList.add('is-error');
      wrap?.classList.add('is-error');
    };
    if (img.complete) {
      if (img.naturalWidth > 0) markLoaded();
      else markError();
    } else {
      img.addEventListener('load', markLoaded, { once: true });
      img.addEventListener('error', markError, { once: true });
    }
  });
}

export function mountRedesignCarousel(
  rootEl: HTMLElement,
  options: RedesignCarouselOptions,
): RedesignCarouselController | null {
  const viewportEl = rootEl.querySelector<HTMLElement>('[data-rp-carousel-viewport]');
  const trackEl = rootEl.querySelector<HTMLElement>('[data-rp-carousel-track]');
  if (!viewportEl || !trackEl || options.count <= 0) return null;

  const blueprints: HTMLElement[] = [];
  for (let i = 0; i < options.count; i += 1) {
    const bp = rootEl.querySelector<HTMLElement>(`[data-rp-carousel-item="${i}"]`);
    if (bp) blueprints.push(bp);
  }
  if (blueprints.length === 0) return null;

  const count = blueprints.length;
  const initialIndex = options.initialIndex ?? 0;
  const mobileCardRatio = options.mobileCardRatio ?? 0.66;
  const desktopVisibleCount = options.desktopVisibleCount ?? 3;
  const desktopCardRatio = options.desktopCardRatio;
  const maxCardWidth = options.maxCardWidth;
  const desktopMaxCardWidth = options.desktopMaxCardWidth;
  const mobileGap = options.mobileGap ?? 16;
  const desktopGap = options.desktopGap ?? 28;
  const centerScale = options.centerScale ?? 1.04;
  const desktopCenterScale = options.desktopCenterScale;
  const sideScale = options.sideScale ?? 0.91;
  const desktopSideScale = options.desktopSideScale;
  const sideOpacity = options.sideOpacity ?? 0.78;
  const autoPlay = options.autoPlay ?? true;
  const autoPlayIntervalMs = options.autoPlayIntervalMs ?? 2800;
  const autoPlayGlideMs = options.autoPlayGlideMs ?? 1100;

  const reducedMotionQuery =
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;

  const initialSlot = wrapIndex(initialIndex, count);

  // Motion & state variables (zero layout thrash during 60/120fps motion)
  let centerSlot = initialSlot;
  let position = initialSlot;
  let targetSlot = initialSlot;
  let activeDirection: 'prev' | 'next' = 'next';
  let rafId: number | null = null;
  let wheelSettleTimer: number | null = null;
  let autoPlayTimer: number | null = null;
  let didDrag = false;
  let isInteracting = false;
  let isHovering = false;
  let isFocusWithin = false;
  let isInView = true;
  let isPageVisible = typeof document !== 'undefined' ? !document.hidden : true;

  const slotMap = new Map<number, HTMLDivElement>();

  // Layout geometry
  const layout = {
    effectiveWidth: 375,
    isDesktop: false,
    gap: mobileGap,
    cardWidth: 202,
    stepPx: 214,
    resolvedCenterScale: centerScale,
    resolvedSideScale: sideScale,
  };

  const computeLayout = () => {
    const isDesktop = window.innerWidth >= 768;
    const width = viewportEl.clientWidth || (isDesktop ? 1024 : 375);
    const gap = isDesktop ? desktopGap : mobileGap;
    const rawCardWidth = isDesktop
      ? desktopVisibleCount === 3
        ? (width - 2 * gap) / 3
        : desktopCardRatio
          ? Math.round(width * desktopCardRatio)
          : width
      : Math.round(width * mobileCardRatio);
    const activeMaxWidth = isDesktop ? (desktopMaxCardWidth ?? maxCardWidth) : maxCardWidth;
    const cardWidth = activeMaxWidth ? Math.min(rawCardWidth, activeMaxWidth) : rawCardWidth;

    layout.effectiveWidth = width;
    layout.isDesktop = isDesktop;
    layout.gap = gap;
    layout.cardWidth = cardWidth;
    layout.stepPx = Math.max(1, cardWidth + gap);
    layout.resolvedCenterScale = isDesktop ? (desktopCenterScale ?? centerScale) : centerScale;
    layout.resolvedSideScale = isDesktop ? (desktopSideScale ?? sideScale) : sideScale;

    trackEl.style.gap = `${gap}px`;
    slotMap.forEach((slotEl) => {
      slotEl.style.width = `${cardWidth}px`;
    });
  };

  const wireSlotFocusClick = (slotEl: HTMLDivElement, vSlot: number) => {
    slotEl.addEventListener('click', (event) => {
      if (didDrag) return;
      const target = event.target as HTMLElement | null;
      const focusTrigger = target?.closest<HTMLElement>('[data-rp-focus-on-click]');
      if (!focusTrigger) return;
      if (vSlot !== centerSlot) {
        event.preventDefault();
        focusVirtualSlot(vSlot);
      }
    });
  };

  const createSlotElement = (vSlot: number): HTMLDivElement => {
    const itemIndex = wrapIndex(vSlot, count);
    const slotEl = document.createElement('div');
    slotEl.className = 'rp-carousel-slot';
    slotEl.dataset.vslot = String(vSlot);
    slotEl.dataset.itemIndex = String(itemIndex);
    slotEl.style.width = `${layout.cardWidth}px`;
    slotEl.style.transformOrigin = 'center center';

    const blueprint = blueprints[itemIndex];
    Array.from(blueprint.children).forEach((child) => {
      slotEl.appendChild(child.cloneNode(true));
    });
    wireProgressiveImages(slotEl);
    wireSlotFocusClick(slotEl, vSlot);

    return slotEl;
  };

  const applyTransforms = (pos: number, domCenterSlot: number) => {
    const {
      effectiveWidth: width,
      cardWidth: cw,
      stepPx: step,
      resolvedCenterScale: cScale,
      resolvedSideScale: sScale,
    } = layout;

    const firstSlotOffset = domCenterSlot - HALF_SLOTS - pos;
    const trackTranslateX = (width - cw) / 2 + firstSlotOffset * step;
    trackEl.style.transform = `translate3d(${trackTranslateX.toFixed(3)}px, 0, 0)`;

    for (let i = 0; i < SLOT_OFFSETS.length; i += 1) {
      const vSlot = domCenterSlot + SLOT_OFFSETS[i];
      const el = slotMap.get(vSlot);
      if (!el) continue;

      const { scale, opacity, zIndex } = computeSlotMetrics(
        vSlot - pos,
        cScale,
        sScale,
        sideOpacity,
      );
      el.style.transform = `scale(${scale.toFixed(4)})`;
      el.style.opacity = opacity.toFixed(4);
      el.style.zIndex = String(zIndex);
    }

    options.onPositionChange?.(pos, domCenterSlot);
  };

  // Shift the 7-slot DOM window while keeping retained DOM nodes in-place to preserve CSS transitions
  const syncSlots = (nextCenter: number, notifyChange: boolean) => {
    const minSlot = nextCenter - HALF_SLOTS;
    const maxSlot = nextCenter + HALF_SLOTS;

    // Remove out-of-window slots
    Array.from(slotMap.keys()).forEach((existingSlot) => {
      if (existingSlot < minSlot || existingSlot > maxSlot) {
        const el = slotMap.get(existingSlot);
        el?.remove();
        slotMap.delete(existingSlot);
      }
    });

    // Ensure all 7 slots exist in exact ascending vSlot order without moving retained nodes unnecessarily
    for (let i = 0; i < SLOT_OFFSETS.length; i += 1) {
      const vSlot = nextCenter + SLOT_OFFSETS[i];
      let slotEl = slotMap.get(vSlot);
      if (!slotEl) {
        slotEl = createSlotElement(vSlot);
        slotMap.set(vSlot, slotEl);

        // Insert before the first existing DOM child with a higher vSlot
        let inserted = false;
        const children = trackEl.children;
        for (let c = 0; c < children.length; c += 1) {
          const child = children[c] as HTMLElement;
          const childSlot = Number(child.dataset.vslot);
          if (!Number.isNaN(childSlot) && childSlot > vSlot) {
            trackEl.insertBefore(slotEl, child);
            inserted = true;
            break;
          }
        }
        if (!inserted) {
          trackEl.appendChild(slotEl);
        }
      }

      const isCenter = vSlot === nextCenter;
      slotEl.classList.toggle('is-center', isCenter);
      slotEl.dataset.isCenter = isCenter ? 'true' : 'false';
    }

    centerSlot = nextCenter;
    applyTransforms(position, centerSlot);

    if (notifyChange) {
      options.onActiveIndexChange?.(wrapIndex(centerSlot, count), activeDirection);
    }
  };

  const setPositionDirect = (nextPos: number) => {
    position = nextPos;
    applyTransforms(nextPos, centerSlot);

    const nextRounded = Math.round(nextPos);
    if (nextRounded !== centerSlot) {
      syncSlots(nextRounded, true);
    }
  };

  const setDraggingState = (dragging: boolean) => {
    viewportEl.classList.toggle('is-dragging', dragging);
  };

  const cancelAnimation = () => {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  const clearWheelTimer = () => {
    if (wheelSettleTimer !== null) {
      window.clearTimeout(wheelSettleTimer);
      wheelSettleTimer = null;
    }
  };

  const clearAutoPlayTimer = () => {
    if (autoPlayTimer !== null) {
      window.clearTimeout(autoPlayTimer);
      autoPlayTimer = null;
    }
  };

  const animateTo = (
    nextTarget: number,
    durationMs = 620,
    easing: EasingMode = 'easeInOut',
    onComplete?: () => void,
  ) => {
    cancelAnimation();
    clearWheelTimer();
    targetSlot = nextTarget;

    const startPos = position;
    const delta = nextTarget - startPos;
    const effectiveDuration = reducedMotionQuery?.matches ? 0 : durationMs;

    if (Math.abs(delta) < 0.0005 || effectiveDuration <= 0) {
      setPositionDirect(nextTarget);
      onComplete?.();
      return;
    }

    const startTime = performance.now();
    const easeFn = easing === 'easeOut' ? easeOutCubic : easeInOutSmooth;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / effectiveDuration);
      const eased = easeFn(progress);
      setPositionDirect(startPos + delta * eased);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        rafId = null;
        setPositionDirect(nextTarget);
        onComplete?.();
      }
    };

    rafId = window.requestAnimationFrame(step);
  };

  const scheduleAutoPlay = () => {
    clearAutoPlayTimer();
    if (
      !autoPlay ||
      count <= 1 ||
      autoPlayIntervalMs <= 0 ||
      reducedMotionQuery?.matches ||
      isInteracting ||
      isHovering ||
      isFocusWithin ||
      !isInView ||
      !isPageVisible
    ) {
      return;
    }

    autoPlayTimer = window.setTimeout(() => {
      autoPlayTimer = null;
      if (
        !autoPlay ||
        count <= 1 ||
        reducedMotionQuery?.matches ||
        isInteracting ||
        isHovering ||
        isFocusWithin ||
        !isInView ||
        !isPageVisible
      ) {
        return;
      }
      const nextSlot = Math.round(position) + 1;
      activeDirection = 'next';
      animateTo(nextSlot, autoPlayGlideMs, 'easeInOut', () => {
        scheduleAutoPlay();
      });
    }, autoPlayIntervalMs);
  };

  const stepBy = (direction: -1 | 1) => {
    if (count <= 1) return;
    clearAutoPlayTimer();
    activeDirection = direction < 0 ? 'prev' : 'next';
    const baseSlot = rafId !== null ? targetSlot : Math.round(position);
    animateTo(baseSlot + direction, 620, 'easeInOut', () => {
      scheduleAutoPlay();
    });
  };

  const focusVirtualSlot = (slot: number) => {
    if (count <= 1) return;
    clearAutoPlayTimer();
    const currentRounded = Math.round(position);
    if (slot < currentRounded) activeDirection = 'prev';
    else if (slot > currentRounded) activeDirection = 'next';
    animateTo(slot, 620, 'easeInOut', () => {
      scheduleAutoPlay();
    });
  };

  const settleAfterDrag = (startSlot: number, velocityPxPerMs: number) => {
    const currentPos = position;
    const velSlotsPerSec = -(velocityPxPerMs * 1000) / layout.stepPx;
    let nextTarget: number;

    if (Math.abs(velSlotsPerSec) > 0.35) {
      nextTarget =
        velSlotsPerSec > 0 ? Math.floor(currentPos) + 1 : Math.ceil(currentPos) - 1;
    } else {
      const startRounded = Math.round(startSlot);
      const deltaFromStart = currentPos - startRounded;
      if (Math.abs(deltaFromStart) >= 0.16) {
        if (Math.abs(deltaFromStart) < 1) {
          nextTarget = startRounded + Math.sign(deltaFromStart);
        } else {
          nextTarget = Math.round(currentPos);
        }
      } else {
        nextTarget = startRounded;
      }
    }

    const startRounded = Math.round(startSlot);
    if (nextTarget < startRounded) activeDirection = 'prev';
    else if (nextTarget > startRounded) activeDirection = 'next';

    animateTo(nextTarget, 420, 'easeOut', () => {
      scheduleAutoPlay();
    });
  };

  // Adopt server-rendered initial 7 slots if present, otherwise build fresh
  const existingChildren = Array.from(trackEl.querySelectorAll<HTMLDivElement>(':scope > .rp-carousel-slot'));
  if (existingChildren.length === SLOT_OFFSETS.length) {
    existingChildren.forEach((child, idx) => {
      const vSlot = initialSlot + SLOT_OFFSETS[idx];
      child.dataset.vslot = String(vSlot);
      child.dataset.itemIndex = String(wrapIndex(vSlot, count));
      slotMap.set(vSlot, child);
      wireProgressiveImages(child);
      wireSlotFocusClick(child, vSlot);
    });
  } else {
    trackEl.textContent = '';
  }

  computeLayout();
  syncSlots(initialSlot, false);

  // Resize + ResizeObserver measurement
  const handleResize = () => {
    computeLayout();
    applyTransforms(position, centerSlot);
  };
  window.addEventListener('resize', handleResize);

  let resizeObserver: ResizeObserver | null = null;
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(viewportEl);
  }

  // Visibility + IntersectionObserver autoplay pause
  const handleVisibilityChange = () => {
    isPageVisible = !document.hidden;
    if (isPageVisible) scheduleAutoPlay();
    else clearAutoPlayTimer();
  };
  document.addEventListener('visibilitychange', handleVisibilityChange);

  let intersectionObserver: IntersectionObserver | null = null;
  if (typeof IntersectionObserver !== 'undefined') {
    intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isInView = Boolean(entry?.isIntersecting);
        if (isInView) scheduleAutoPlay();
        else clearAutoPlayTimer();
      },
      { threshold: 0.15 },
    );
    intersectionObserver.observe(viewportEl);
  } else {
    scheduleAutoPlay();
  }

  const handleReducedMotionChange = () => {
    if (reducedMotionQuery?.matches) clearAutoPlayTimer();
    else scheduleAutoPlay();
  };
  reducedMotionQuery?.addEventListener?.('change', handleReducedMotionChange);

  // Native touch gesture handling (exact pinch-safe, vertical-scroll-safe axis lock)
  let touchId: number | null = null;
  let touchStartX = 0;
  let touchStartY = 0;
  let touchDragAnchorX = 0;
  let touchStartPos = 0;
  let lockedAxis: 'x' | 'y' | null = null;
  let touchLastX = 0;
  let touchLastTime = 0;
  let touchVelPxPerMs = 0;
  let touchInterruptedAnim = false;

  const findTouch = (touches: TouchList, id: number): Touch | null => {
    for (let i = 0; i < touches.length; i += 1) {
      if (touches[i].identifier === id) return touches[i];
    }
    return null;
  };

  const abortTouchForPinch = () => {
    if (touchId === null && !isInteracting) return;
    const wasDisplaced = lockedAxis === 'x' || touchInterruptedAnim;
    touchId = null;
    lockedAxis = null;
    touchInterruptedAnim = false;
    isInteracting = false;
    didDrag = false;
    setDraggingState(false);
    if (wasDisplaced) {
      animateTo(Math.round(position), 360, 'easeOut', () => {
        scheduleAutoPlay();
      });
    } else {
      scheduleAutoPlay();
    }
  };

  const onTouchStart = (event: TouchEvent) => {
    if (count <= 1) return;
    if (event.touches.length > 1) {
      abortTouchForPinch();
      return;
    }
    if (event.touches.length !== 1) return;
    if ((window.visualViewport?.scale ?? 1) > 1.05) return;

    const target = event.target as HTMLElement | null;
    if (target?.closest('button')) return;

    const touch = event.touches[0];
    touchId = touch.identifier;
    touchStartX = touch.clientX;
    touchStartY = touch.clientY;
    touchDragAnchorX = touch.clientX;
    touchLastX = touch.clientX;
    touchLastTime = performance.now();
    touchVelPxPerMs = 0;
    lockedAxis = null;
    didDrag = false;
    touchInterruptedAnim = rafId !== null;

    isInteracting = true;
    clearAutoPlayTimer();
    if (touchInterruptedAnim) cancelAnimation();
    clearWheelTimer();
    touchStartPos = position;
  };

  const onTouchMove = (event: TouchEvent) => {
    if (event.touches.length > 1) {
      abortTouchForPinch();
      return;
    }
    if (touchId === null) return;
    const touch = findTouch(event.touches, touchId);
    if (!touch) return;

    const dx = touch.clientX - touchStartX;
    const dy = touch.clientY - touchStartY;

    if (!lockedAxis) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (Math.abs(dy) > Math.abs(dx) * 1.15) {
        lockedAxis = 'y';
        isInteracting = false;
        if (touchInterruptedAnim) {
          animateTo(Math.round(position), 380, 'easeOut', () => {
            scheduleAutoPlay();
          });
          touchInterruptedAnim = false;
        } else {
          scheduleAutoPlay();
        }
        touchId = null;
        return;
      }

      lockedAxis = 'x';
      didDrag = true;
      touchDragAnchorX = touch.clientX;
      touchStartPos = position;
      setDraggingState(true);
    }

    if (lockedAxis === 'x') {
      if (event.cancelable) event.preventDefault();

      const now = performance.now();
      const dt = Math.max(1, now - touchLastTime);
      const instantVel = (touch.clientX - touchLastX) / dt;
      touchVelPxPerMs = touchVelPxPerMs * 0.35 + instantVel * 0.65;
      touchLastX = touch.clientX;
      touchLastTime = now;

      const nextPos = touchStartPos - (touch.clientX - touchDragAnchorX) / layout.stepPx;
      setPositionDirect(nextPos);
    }
  };

  const onTouchEnd = (event: TouchEvent) => {
    if (touchId === null) return;
    const ended = findTouch(event.changedTouches, touchId);
    if (!ended) return;

    const wasHorizontal = lockedAxis === 'x';
    touchId = null;
    lockedAxis = null;
    isInteracting = false;

    if (wasHorizontal) {
      setDraggingState(false);
      settleAfterDrag(touchStartPos, touchVelPxPerMs);
      window.setTimeout(() => {
        didDrag = false;
      }, 80);
    } else if (touchInterruptedAnim) {
      touchInterruptedAnim = false;
      animateTo(Math.round(position), 380, 'easeOut', () => {
        scheduleAutoPlay();
      });
    } else {
      scheduleAutoPlay();
    }
  };

  // Horizontal trackpad wheel handling
  const onWheel = (event: WheelEvent) => {
    if (count <= 1) return;
    if (event.ctrlKey || event.metaKey) return;

    const absX = Math.abs(event.deltaX);
    const absY = Math.abs(event.deltaY);
    if (absX <= absY || absX < 1.5) return;

    if (event.cancelable) event.preventDefault();

    clearAutoPlayTimer();
    cancelAnimation();
    activeDirection = event.deltaX < 0 ? 'prev' : 'next';
    const rawStepDelta = event.deltaX / layout.stepPx;
    const clampedDelta = Math.max(-0.55, Math.min(0.55, rawStepDelta));
    setPositionDirect(position + clampedDelta);

    clearWheelTimer();
    wheelSettleTimer = window.setTimeout(() => {
      wheelSettleTimer = null;
      animateTo(Math.round(position), 420, 'easeOut', () => {
        scheduleAutoPlay();
      });
    }, 120);
  };

  // Desktop mouse drag
  const onMouseDown = (event: MouseEvent) => {
    if (event.button !== 0 || count <= 1) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest('button')) return;

    const startX = event.clientX;
    let dragAnchorX = startX;
    let startPos = position;
    let dragging = false;
    let lastX = startX;
    let lastTime = performance.now();
    let velocityPxPerMs = 0;
    const interruptedAnimation = rafId !== null;

    isInteracting = true;
    clearAutoPlayTimer();
    if (interruptedAnimation) cancelAnimation();
    clearWheelTimer();
    didDrag = false;

    const onMouseMove = (moveEvent: MouseEvent) => {
      const dx = moveEvent.clientX - startX;
      if (!dragging) {
        if (Math.abs(dx) < 5) return;
        dragging = true;
        didDrag = true;
        dragAnchorX = moveEvent.clientX;
        startPos = position;
        setDraggingState(true);
      }

      const now = performance.now();
      const dt = Math.max(1, now - lastTime);
      const instantVel = (moveEvent.clientX - lastX) / dt;
      velocityPxPerMs = velocityPxPerMs * 0.35 + instantVel * 0.65;
      lastX = moveEvent.clientX;
      lastTime = now;

      const nextPos = startPos - (moveEvent.clientX - dragAnchorX) / layout.stepPx;
      setPositionDirect(nextPos);
    };

    const onMouseUp = () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      isInteracting = false;

      if (dragging) {
        setDraggingState(false);
        settleAfterDrag(startPos, velocityPxPerMs);
        window.setTimeout(() => {
          didDrag = false;
        }, 80);
      } else if (interruptedAnimation) {
        animateTo(Math.round(position), 380, 'easeOut', () => {
          scheduleAutoPlay();
        });
      } else {
        scheduleAutoPlay();
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  // Pause autoplay on desktop mouse hover; never trap touch taps
  const onPointerEnter = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') {
      isHovering = true;
      clearAutoPlayTimer();
    }
  };

  const onPointerLeave = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') {
      isHovering = false;
      scheduleAutoPlay();
    }
  };

  const onDragStart = (event: DragEvent) => {
    event.preventDefault();
  };

  const onClickCapture = (event: MouseEvent) => {
    if (didDrag) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepBy(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepBy(1);
    }
  };

  const onFocusIn = () => {
    isFocusWithin = true;
    clearAutoPlayTimer();
  };

  const onFocusOut = (event: FocusEvent) => {
    const nextFocused = event.relatedTarget as Node | null;
    if (!nextFocused || !viewportEl.contains(nextFocused)) {
      isFocusWithin = false;
      scheduleAutoPlay();
    }
  };

  viewportEl.addEventListener('touchstart', onTouchStart, { passive: true });
  viewportEl.addEventListener('touchmove', onTouchMove, { passive: false });
  viewportEl.addEventListener('touchend', onTouchEnd, { passive: true });
  viewportEl.addEventListener('touchcancel', onTouchEnd, { passive: true });
  viewportEl.addEventListener('wheel', onWheel, { passive: false });
  viewportEl.addEventListener('mousedown', onMouseDown);
  viewportEl.addEventListener('pointerenter', onPointerEnter);
  viewportEl.addEventListener('pointerleave', onPointerLeave);
  viewportEl.addEventListener('dragstart', onDragStart);
  viewportEl.addEventListener('click', onClickCapture, true);
  viewportEl.addEventListener('keydown', onKeyDown);
  viewportEl.addEventListener('focusin', onFocusIn);
  viewportEl.addEventListener('focusout', onFocusOut);

  return {
    prev: () => stepBy(-1),
    next: () => stepBy(1),
    focusSlot: (vSlot: number) => focusVirtualSlot(vSlot),
    getActiveIndex: () => wrapIndex(centerSlot, count),
    destroy: () => {
      cancelAnimation();
      clearWheelTimer();
      clearAutoPlayTimer();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      reducedMotionQuery?.removeEventListener?.('change', handleReducedMotionChange);
      viewportEl.removeEventListener('touchstart', onTouchStart);
      viewportEl.removeEventListener('touchmove', onTouchMove);
      viewportEl.removeEventListener('touchend', onTouchEnd);
      viewportEl.removeEventListener('touchcancel', onTouchEnd);
      viewportEl.removeEventListener('wheel', onWheel);
      viewportEl.removeEventListener('mousedown', onMouseDown);
      viewportEl.removeEventListener('pointerenter', onPointerEnter);
      viewportEl.removeEventListener('pointerleave', onPointerLeave);
      viewportEl.removeEventListener('dragstart', onDragStart);
      viewportEl.removeEventListener('click', onClickCapture, true);
      viewportEl.removeEventListener('keydown', onKeyDown);
      viewportEl.removeEventListener('focusin', onFocusIn);
      viewportEl.removeEventListener('focusout', onFocusOut);
    },
  };
}
