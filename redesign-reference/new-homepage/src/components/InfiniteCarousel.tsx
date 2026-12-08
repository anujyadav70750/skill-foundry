import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';

export interface CarouselControls {
  prev: () => void;
  next: () => void;
  activeIndex: number;
  activeDirection: 'prev' | 'next';
}

export interface CarouselItemRenderArgs<T> {
  item: T;
  index: number;
  isCenter: boolean;
  onFocusCard: () => void;
}

interface InfiniteCarouselProps<T> {
  items: T[];
  initialIndex?: number;
  mobileCardRatio?: number;
  desktopVisibleCount?: 3 | 1;
  desktopCardRatio?: number;
  mobileGap?: number;
  desktopGap?: number;
  centerScale?: number;
  desktopCenterScale?: number;
  sideScale?: number;
  desktopSideScale?: number;
  sideOpacity?: number;
  trackPaddingClassName?: string;
  viewportClassName?: string;
  autoPlay?: boolean;
  autoPlayIntervalMs?: number;
  autoPlayGlideMs?: number;
  ariaLabel: string;
  onActiveIndexChange?: (index: number) => void;
  renderHeader?: (controls: CarouselControls) => ReactNode;
  renderOverlayControls?: (controls: CarouselControls) => ReactNode;
  renderItem: (args: CarouselItemRenderArgs<T>) => ReactNode;
  renderControls?: (controls: CarouselControls) => ReactNode;
}

type EasingMode = 'easeInOut' | 'easeOut';

const HALF_SLOTS = 3;
const SLOT_OFFSETS = [-3, -2, -1, 0, 1, 2, 3] as const;

function wrapIndex(index: number, length: number): number {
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

export default function InfiniteCarousel<T>({
  items,
  initialIndex = 0,
  mobileCardRatio = 0.66,
  desktopVisibleCount = 3,
  desktopCardRatio,
  mobileGap = 16,
  desktopGap = 28,
  centerScale = 1.04,
  desktopCenterScale,
  sideScale = 0.91,
  desktopSideScale,
  sideOpacity = 0.78,
  trackPaddingClassName = 'py-4 md:py-6',
  viewportClassName = '',
  autoPlay = true,
  autoPlayIntervalMs = 2800,
  autoPlayGlideMs = 1100,
  ariaLabel,
  onActiveIndexChange,
  renderHeader,
  renderOverlayControls,
  renderItem,
  renderControls,
}: InfiniteCarouselProps<T>) {
  const count = items.length;
  const initialSlot = wrapIndex(initialIndex, count);

  // Low-frequency React state: updates ONLY when crossing an integer slot boundary
  const [centerSlot, setCenterSlot] = useState<number>(initialSlot);
  const [activeDirection, setActiveDirection] = useState<'prev' | 'next'>('next');
  const [isDragging, setIsDragging] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : false,
  );

  // High-frequency DOM & motion refs: zero React re-renders during 60/120fps motion
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const slotRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const positionRef = useRef<number>(initialSlot);
  const committedCenterSlotRef = useRef<number>(initialSlot);
  const targetSlotRef = useRef<number>(initialSlot);
  const rafRef = useRef<number | null>(null);
  const wheelSettleTimerRef = useRef<number | null>(null);
  const autoPlayTimerRef = useRef<number | null>(null);
  const didDragRef = useRef<boolean>(false);
  const isInteractingRef = useRef<boolean>(false);
  const isHoveringRef = useRef<boolean>(false);
  const isInViewRef = useRef<boolean>(true);
  const isPageVisibleRef = useRef<boolean>(true);

  // Compute responsive geometry
  const effectiveWidth = viewportWidth || (isDesktop ? 1024 : 375);
  const gap = isDesktop ? desktopGap : mobileGap;

  const cardWidth = isDesktop
    ? desktopVisibleCount === 3
      ? (effectiveWidth - 2 * gap) / 3
      : desktopCardRatio
        ? Math.round(effectiveWidth * desktopCardRatio)
        : effectiveWidth
    : Math.round(effectiveWidth * mobileCardRatio);

  const stepPx = Math.max(1, cardWidth + gap);
  const resolvedCenterScale = isDesktop ? (desktopCenterScale ?? centerScale) : centerScale;
  const resolvedSideScale = isDesktop ? (desktopSideScale ?? sideScale) : sideScale;

  // Keep latest geometry in a ref so rAF and native listeners always read fresh values
  const layoutRef = useRef({
    effectiveWidth,
    cardWidth,
    stepPx,
    resolvedCenterScale,
    resolvedSideScale,
    sideOpacity,
  });

  layoutRef.current = {
    effectiveWidth,
    cardWidth,
    stepPx,
    resolvedCenterScale,
    resolvedSideScale,
    sideOpacity,
  };

  // Write GPU-composited track & slot transforms directly to DOM (0 React re-renders)
  const applyTransforms = useCallback((pos: number, domCenterSlot: number) => {
    const {
      effectiveWidth: width,
      cardWidth: cw,
      stepPx: step,
      resolvedCenterScale: cScale,
      resolvedSideScale: sScale,
      sideOpacity: sOpacity,
    } = layoutRef.current;

    const track = trackRef.current;
    if (track) {
      const firstSlotOffset = domCenterSlot - HALF_SLOTS - pos;
      const trackTranslateX = (width - cw) / 2 + firstSlotOffset * step;
      track.style.transform = `translate3d(${trackTranslateX.toFixed(3)}px, 0, 0)`;
    }

    const slots = slotRefs.current;
    for (let i = 0; i < SLOT_OFFSETS.length; i += 1) {
      const vSlot = domCenterSlot + SLOT_OFFSETS[i];
      const el = slots.get(vSlot);
      if (!el) continue;

      const { scale, opacity, zIndex } = computeSlotMetrics(
        vSlot - pos,
        cScale,
        sScale,
        sOpacity,
      );
      el.style.transform = `scale(${scale.toFixed(4)})`;
      el.style.opacity = opacity.toFixed(4);
      el.style.zIndex = String(zIndex);
    }
  }, []);

  // Update position smoothly and trigger React state ONLY when crossing an integer slot
  const setPositionDirect = useCallback(
    (nextPos: number) => {
      positionRef.current = nextPos;
      applyTransforms(nextPos, committedCenterSlotRef.current);

      const nextRounded = Math.round(nextPos);
      if (nextRounded !== committedCenterSlotRef.current) {
        setCenterSlot(nextRounded);
      }
    },
    [applyTransforms],
  );

  // Synchronize DOM transforms atomically BEFORE browser paint whenever React shifts the 7-slot window or resizes
  useLayoutEffect(() => {
    committedCenterSlotRef.current = centerSlot;
    applyTransforms(positionRef.current, centerSlot);
  }, [centerSlot, viewportWidth, isDesktop, cardWidth, gap, applyTransforms]);

  // Measure carousel viewport width and responsive breakpoint
  useEffect(() => {
    const node = viewportRef.current;
    if (!node) return;

    const updateLayout = () => {
      setViewportWidth(node.clientWidth);
      setIsDesktop(window.innerWidth >= 768);
    };

    updateLayout();

    window.addEventListener('resize', updateLayout);
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateLayout);
      observer.observe(node);
      return () => {
        observer.disconnect();
        window.removeEventListener('resize', updateLayout);
      };
    }

    return () => window.removeEventListener('resize', updateLayout);
  }, []);

  const cancelAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const clearWheelTimer = useCallback(() => {
    if (wheelSettleTimerRef.current !== null) {
      window.clearTimeout(wheelSettleTimerRef.current);
      wheelSettleTimerRef.current = null;
    }
  }, []);

  const clearAutoPlayTimer = useCallback(() => {
    if (autoPlayTimerRef.current !== null) {
      window.clearTimeout(autoPlayTimerRef.current);
      autoPlayTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      cancelAnimation();
      clearWheelTimer();
      clearAutoPlayTimer();
    };
  }, [cancelAnimation, clearWheelTimer, clearAutoPlayTimer]);

  const animateTo = useCallback(
    (
      targetSlot: number,
      durationMs = 620,
      easing: EasingMode = 'easeInOut',
      onComplete?: () => void,
    ) => {
      cancelAnimation();
      clearWheelTimer();
      targetSlotRef.current = targetSlot;

      const startPos = positionRef.current;
      const delta = targetSlot - startPos;

      if (Math.abs(delta) < 0.0005) {
        setPositionDirect(targetSlot);
        onComplete?.();
        return;
      }

      const startTime = performance.now();
      const easeFn = easing === 'easeOut' ? easeOutCubic : easeInOutSmooth;

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        const eased = easeFn(progress);
        const nextPos = startPos + delta * eased;

        setPositionDirect(nextPos);

        if (progress < 1) {
          rafRef.current = window.requestAnimationFrame(step);
        } else {
          rafRef.current = null;
          setPositionDirect(targetSlot);
          onComplete?.();
        }
      };

      rafRef.current = window.requestAnimationFrame(step);
    },
    [cancelAnimation, clearWheelTimer, setPositionDirect],
  );

  const scheduleAutoPlay = useCallback(() => {
    clearAutoPlayTimer();
    if (
      !autoPlay ||
      count <= 1 ||
      autoPlayIntervalMs <= 0 ||
      isInteractingRef.current ||
      isHoveringRef.current ||
      !isInViewRef.current ||
      !isPageVisibleRef.current
    ) {
      return;
    }

    autoPlayTimerRef.current = window.setTimeout(() => {
      autoPlayTimerRef.current = null;
      if (
        !autoPlay ||
        count <= 1 ||
        isInteractingRef.current ||
        isHoveringRef.current ||
        !isInViewRef.current ||
        !isPageVisibleRef.current
      ) {
        return;
      }
      const nextSlot = Math.round(positionRef.current) + 1;
      setActiveDirection('next');
      animateTo(nextSlot, autoPlayGlideMs, 'easeInOut', () => {
        scheduleAutoPlay();
      });
    }, autoPlayIntervalMs);
  }, [animateTo, autoPlay, autoPlayGlideMs, autoPlayIntervalMs, clearAutoPlayTimer, count]);

  // Pause autoplay when carousel is offscreen or browser tab is hidden
  useEffect(() => {
    if (!autoPlay || count <= 1) {
      clearAutoPlayTimer();
      return;
    }

    const node = viewportRef.current;
    isPageVisibleRef.current = typeof document !== 'undefined' ? !document.hidden : true;

    const handleVisibilityChange = () => {
      isPageVisibleRef.current = !document.hidden;
      if (isPageVisibleRef.current) {
        scheduleAutoPlay();
      } else {
        clearAutoPlayTimer();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    let observer: IntersectionObserver | null = null;
    if (node && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          isInViewRef.current = Boolean(entry?.isIntersecting);
          if (isInViewRef.current) {
            scheduleAutoPlay();
          } else {
            clearAutoPlayTimer();
          }
        },
        { threshold: 0.15 },
      );
      observer.observe(node);
    } else {
      scheduleAutoPlay();
    }

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      observer?.disconnect();
      clearAutoPlayTimer();
    };
  }, [autoPlay, clearAutoPlayTimer, count, scheduleAutoPlay]);

  const stepBy = useCallback(
    (direction: -1 | 1) => {
      if (count <= 1) return;
      clearAutoPlayTimer();
      setActiveDirection(direction < 0 ? 'prev' : 'next');
      const baseSlot =
        rafRef.current !== null ? targetSlotRef.current : Math.round(positionRef.current);
      animateTo(baseSlot + direction, 620, 'easeInOut', () => {
        scheduleAutoPlay();
      });
    },
    [animateTo, clearAutoPlayTimer, count, scheduleAutoPlay],
  );

  const handlePrev = useCallback(() => stepBy(-1), [stepBy]);
  const handleNext = useCallback(() => stepBy(1), [stepBy]);

  const focusVirtualSlot = useCallback(
    (slot: number) => {
      if (count <= 1) return;
      clearAutoPlayTimer();
      const currentRounded = Math.round(positionRef.current);
      if (slot < currentRounded) {
        setActiveDirection('prev');
      } else if (slot > currentRounded) {
        setActiveDirection('next');
      }
      animateTo(slot, 620, 'easeInOut', () => {
        scheduleAutoPlay();
      });
    },
    [animateTo, clearAutoPlayTimer, count, scheduleAutoPlay],
  );

  // Resolve target slot after touch or mouse drag release using momentum-preserving ease-out
  const settleAfterDrag = useCallback(
    (startSlot: number, velocityPxPerMs: number) => {
      const currentPos = positionRef.current;
      const velSlotsPerSec = -(velocityPxPerMs * 1000) / layoutRef.current.stepPx;
      let targetSlot: number;

      if (Math.abs(velSlotsPerSec) > 0.35) {
        targetSlot =
          velSlotsPerSec > 0 ? Math.floor(currentPos) + 1 : Math.ceil(currentPos) - 1;
      } else {
        const startRounded = Math.round(startSlot);
        const deltaFromStart = currentPos - startRounded;
        if (Math.abs(deltaFromStart) >= 0.16) {
          if (Math.abs(deltaFromStart) < 1) {
            targetSlot = startRounded + Math.sign(deltaFromStart);
          } else {
            targetSlot = Math.round(currentPos);
          }
        } else {
          targetSlot = startRounded;
        }
      }

      const startRounded = Math.round(startSlot);
      if (targetSlot < startRounded) {
        setActiveDirection('prev');
      } else if (targetSlot > startRounded) {
        setActiveDirection('next');
      }

      animateTo(targetSlot, 420, 'easeOut', () => {
        scheduleAutoPlay();
      });
    },
    [animateTo, scheduleAutoPlay],
  );

  // Native touch + horizontal wheel listeners for reliable mobile swipe & desktop trackpad scroll
  useEffect(() => {
    const node = viewportRef.current;
    if (!node || count <= 1) return;

    let touchId: number | null = null;
    let startX = 0;
    let startY = 0;
    let dragAnchorX = 0;
    let startPos = 0;
    let lockedAxis: 'x' | 'y' | null = null;
    let lastX = 0;
    let lastTime = 0;
    let velocityPxPerMs = 0;
    let interruptedAnimation = false;

    const findTouch = (touches: TouchList, id: number): Touch | null => {
      for (let i = 0; i < touches.length; i += 1) {
        if (touches[i].identifier === id) return touches[i];
      }
      return null;
    };

    const abortTouchForPinch = () => {
      if (touchId === null && !isInteractingRef.current) return;
      const wasDisplaced = lockedAxis === 'x' || interruptedAnimation;
      touchId = null;
      lockedAxis = null;
      interruptedAnimation = false;
      isInteractingRef.current = false;
      didDragRef.current = false;
      setIsDragging(false);
      if (wasDisplaced) {
        animateTo(Math.round(positionRef.current), 360, 'easeOut', () => {
          scheduleAutoPlay();
        });
      } else {
        scheduleAutoPlay();
      }
    };

    const onTouchStart = (event: TouchEvent) => {
      // Immediately yield any multi-touch gesture (e.g., pinch-to-zoom) to the browser
      if (event.touches.length > 1) {
        abortTouchForPinch();
        return;
      }
      if (event.touches.length !== 1) return;
      // When zoomed in on mobile, let native viewport panning work unobstructed
      if (typeof window !== 'undefined' && (window.visualViewport?.scale ?? 1) > 1.05) {
        return;
      }

      const target = event.target as HTMLElement | null;
      if (target?.closest('button')) return;

      const touch = event.touches[0];
      touchId = touch.identifier;
      startX = touch.clientX;
      startY = touch.clientY;
      dragAnchorX = touch.clientX;
      lastX = touch.clientX;
      lastTime = performance.now();
      velocityPxPerMs = 0;
      lockedAxis = null;
      didDragRef.current = false;
      interruptedAnimation = rafRef.current !== null;

      isInteractingRef.current = true;
      clearAutoPlayTimer();
      if (interruptedAnimation) {
        cancelAnimation();
      }
      clearWheelTimer();
      startPos = positionRef.current;
    };

    const onTouchMove = (event: TouchEvent) => {
      // Never intercept or preventDefault during multi-touch pinch-to-zoom
      if (event.touches.length > 1) {
        abortTouchForPinch();
        return;
      }
      if (touchId === null) return;
      const touch = findTouch(event.touches, touchId);
      if (!touch) return;

      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;

      if (!lockedAxis) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        if (Math.abs(dy) > Math.abs(dx) * 1.15) {
          lockedAxis = 'y';
          isInteractingRef.current = false;
          if (interruptedAnimation) {
            animateTo(Math.round(positionRef.current), 380, 'easeOut', () => {
              scheduleAutoPlay();
            });
            interruptedAnimation = false;
          } else {
            scheduleAutoPlay();
          }
          touchId = null;
          return;
        }

        lockedAxis = 'x';
        didDragRef.current = true;
        dragAnchorX = touch.clientX;
        startPos = positionRef.current;
        setIsDragging(true);
      }

      if (lockedAxis === 'x') {
        if (event.cancelable) {
          event.preventDefault();
        }

        const now = performance.now();
        const dt = Math.max(1, now - lastTime);
        const instantVel = (touch.clientX - lastX) / dt;
        velocityPxPerMs = velocityPxPerMs * 0.35 + instantVel * 0.65;
        lastX = touch.clientX;
        lastTime = now;

        const nextPos = startPos - (touch.clientX - dragAnchorX) / layoutRef.current.stepPx;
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
      isInteractingRef.current = false;

      if (wasHorizontal) {
        setIsDragging(false);
        settleAfterDrag(startPos, velocityPxPerMs);
        window.setTimeout(() => {
          didDragRef.current = false;
        }, 80);
      } else if (interruptedAnimation) {
        interruptedAnimation = false;
        animateTo(Math.round(positionRef.current), 380, 'easeOut', () => {
          scheduleAutoPlay();
        });
      } else {
        scheduleAutoPlay();
      }
    };

    const onWheel = (event: WheelEvent) => {
      // Never intercept trackpad pinch-zoom or Ctrl/Cmd zoom gestures
      if (event.ctrlKey || event.metaKey) return;

      const absX = Math.abs(event.deltaX);
      const absY = Math.abs(event.deltaY);
      if (absX <= absY || absX < 1.5) return;

      if (event.cancelable) {
        event.preventDefault();
      }

      clearAutoPlayTimer();
      cancelAnimation();
      setActiveDirection(event.deltaX < 0 ? 'prev' : 'next');
      const rawStepDelta = event.deltaX / layoutRef.current.stepPx;
      const clampedDelta = Math.max(-0.55, Math.min(0.55, rawStepDelta));
      setPositionDirect(positionRef.current + clampedDelta);

      clearWheelTimer();
      wheelSettleTimerRef.current = window.setTimeout(() => {
        wheelSettleTimerRef.current = null;
        animateTo(Math.round(positionRef.current), 420, 'easeOut', () => {
          scheduleAutoPlay();
        });
      }, 120);
    };

    node.addEventListener('touchstart', onTouchStart, { passive: true });
    node.addEventListener('touchmove', onTouchMove, { passive: false });
    node.addEventListener('touchend', onTouchEnd, { passive: true });
    node.addEventListener('touchcancel', onTouchEnd, { passive: true });
    node.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      node.removeEventListener('touchstart', onTouchStart);
      node.removeEventListener('touchmove', onTouchMove);
      node.removeEventListener('touchend', onTouchEnd);
      node.removeEventListener('touchcancel', onTouchEnd);
      node.removeEventListener('wheel', onWheel);
    };
  }, [
    animateTo,
    cancelAnimation,
    clearAutoPlayTimer,
    clearWheelTimer,
    count,
    scheduleAutoPlay,
    setPositionDirect,
    settleAfterDrag,
  ]);

  // Desktop mouse drag handler
  const handleMouseDown = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (event.button !== 0 || count <= 1) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest('button')) return;

    const startX = event.clientX;
    let dragAnchorX = startX;
    let startPos = positionRef.current;
    let dragging = false;
    let lastX = startX;
    let lastTime = performance.now();
    let velocityPxPerMs = 0;
    const interruptedAnimation = rafRef.current !== null;

    isInteractingRef.current = true;
    clearAutoPlayTimer();
    if (interruptedAnimation) {
      cancelAnimation();
    }
    clearWheelTimer();
    didDragRef.current = false;

    const onMouseMove = (moveEvent: MouseEvent) => {
      const dx = moveEvent.clientX - startX;
      if (!dragging) {
        if (Math.abs(dx) < 5) return;
        dragging = true;
        didDragRef.current = true;
        dragAnchorX = moveEvent.clientX;
        startPos = positionRef.current;
        setIsDragging(true);
      }

      const now = performance.now();
      const dt = Math.max(1, now - lastTime);
      const instantVel = (moveEvent.clientX - lastX) / dt;
      velocityPxPerMs = velocityPxPerMs * 0.35 + instantVel * 0.65;
      lastX = moveEvent.clientX;
      lastTime = now;

      const nextPos = startPos - (moveEvent.clientX - dragAnchorX) / layoutRef.current.stepPx;
      setPositionDirect(nextPos);
    };

    const onMouseUp = () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      isInteractingRef.current = false;

      if (dragging) {
        setIsDragging(false);
        settleAfterDrag(startPos, velocityPxPerMs);
        window.setTimeout(() => {
          didDragRef.current = false;
        }, 80);
      } else if (interruptedAnimation) {
        animateTo(Math.round(positionRef.current), 380, 'easeOut', () => {
          scheduleAutoPlay();
        });
      } else {
        scheduleAutoPlay();
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  // Pause autoplay on desktop mouse hover; never trap mobile touch taps
  const handlePointerEnter = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') {
      isHoveringRef.current = true;
      clearAutoPlayTimer();
    }
  };

  const handlePointerLeave = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') {
      isHoveringRef.current = false;
      scheduleAutoPlay();
    }
  };

  const handleClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (didDragRef.current) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    }
  };

  // Report active centered index cleanly after render
  const activeIndex = wrapIndex(centerSlot, count);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    onActiveIndexChange?.(activeIndex);
  }, [activeIndex, onActiveIndexChange]);

  // Initial render geometry matching current continuous positionRef
  const currentPos = positionRef.current;
  const firstSlotOffset = centerSlot - HALF_SLOTS - currentPos;
  const trackTranslateX = (effectiveWidth - cardWidth) / 2 + firstSlotOffset * stepPx;

  const controls: CarouselControls = {
    prev: handlePrev,
    next: handleNext,
    activeIndex,
    activeDirection,
  };

  return (
    <div>
      {renderHeader?.(controls)}

      <div className="relative">
        <div
          ref={viewportRef}
          role="region"
          aria-roledescription="carousel"
          aria-label={ariaLabel}
          onMouseDown={handleMouseDown}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          onDragStart={(event) => event.preventDefault()}
          onClickCapture={handleClickCapture}
          onKeyDown={handleKeyDown}
          className={`overflow-hidden select-none carousel-touch-surface overscroll-x-contain ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          } ${trackPaddingClassName} ${viewportClassName}`}
        >
          <div
            ref={trackRef}
            className="flex items-stretch will-change-transform"
            style={{
              gap: `${gap}px`,
              transform: `translate3d(${trackTranslateX.toFixed(3)}px, 0, 0)`,
            }}
          >
            {SLOT_OFFSETS.map((slotDelta) => {
              const vSlot = centerSlot + slotDelta;
              const itemIndex = wrapIndex(vSlot, count);
              const item = items[itemIndex];
              const isCenter = vSlot === centerSlot;
              const { scale, opacity, zIndex } = computeSlotMetrics(
                vSlot - currentPos,
                resolvedCenterScale,
                resolvedSideScale,
                sideOpacity,
              );

              const onFocusCard = () => {
                if (didDragRef.current) return;
                if (vSlot !== committedCenterSlotRef.current) {
                  focusVirtualSlot(vSlot);
                }
              };

              return (
                <div
                  key={vSlot}
                  ref={(node) => {
                    if (node) {
                      slotRefs.current.set(vSlot, node);
                    } else {
                      slotRefs.current.delete(vSlot);
                    }
                  }}
                  className="shrink-0 flex flex-col will-change-transform"
                  style={{
                    width: `${cardWidth}px`,
                    transform: `scale(${scale.toFixed(4)})`,
                    opacity: Number(opacity.toFixed(4)),
                    zIndex,
                    transformOrigin: 'center center',
                  }}
                >
                  {renderItem({
                    item,
                    index: itemIndex,
                    isCenter,
                    onFocusCard,
                  })}
                </div>
              );
            })}
          </div>
        </div>

        {renderOverlayControls?.(controls)}
      </div>

      {renderControls?.(controls)}
    </div>
  );
}
