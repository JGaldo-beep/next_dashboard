-- Social Metrics Table
-- Tracks daily snapshots of social media performance per platform
create table public.social_metrics (
  id uuid not null default gen_random_uuid (),
  platform text not null check (platform in ('tiktok', 'instagram', 'linkedin')),
  date date not null,
  followers int not null default 0,
  impressions int not null default 0,
  interactions int not null default 0, -- likes + comments + shares
  posts_count int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint social_metrics_pkey primary key (id),
  constraint social_metrics_platform_date_key unique (platform, date)
);

-- Sales Goals Table
-- Tracks monthly revenue and lead targets
create table public.sales_goals (
  id uuid not null default gen_random_uuid (),
  month date not null, -- stored as the first day of the month (e.g., 2023-10-01)
  revenue_target numeric(10, 2) not null default 0,
  leads_target int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint sales_goals_pkey primary key (id),
  constraint sales_goals_month_key unique (month)
);

-- RLS Policies (Optional, assuming public read for dashboard for now or authenticated)
alter table public.social_metrics enable row level security;
alter table public.sales_goals enable row level security;

create policy "Enable read access for all users" on public.social_metrics
  for select using (true);

create policy "Enable read access for all users" on public.sales_goals
  for select using (true);
