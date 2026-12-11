-- Skill Foundry D1 migration: daily resource view aggregation for automatic Trending Resources
-- Preserves existing cumulative resource_views table used by the Resources Library Popular filter.

CREATE TABLE IF NOT EXISTS resource_view_daily (
  slug TEXT NOT NULL,
  view_date TEXT NOT NULL,
  views INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (slug, view_date)
);

CREATE INDEX IF NOT EXISTS idx_resource_view_daily_date
  ON resource_view_daily (view_date, slug);
