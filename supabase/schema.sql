-- InsurLeads Database Schema — Life Insurance Leads by State
-- Run this in your Supabase SQL editor

create extension if not exists "uuid-ossp";

-- Users table (extends Supabase auth.users)
create table public.users (
  id uuid references auth.users(id) on delete cascade primary key,
  email text not null,
  full_name text not null,
  role text not null default 'agent' check (role in ('agent', 'admin', 'team_member')),
  phone text,
  company text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Leads table (life insurance only)
create table public.leads (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  email text not null,
  phone text not null,
  state text not null,
  source text not null default 'manual' check (source in ('csv', 'google_drive', 'supabase', 'gohighlevel', 'manual')),
  status text not null default 'new' check (status in ('new', 'contacted', 'qualified', 'converted', 'lost')),
  assigned_to uuid references public.users(id),
  sold_status text not null default 'available' check (sold_status in ('available', 'sold', 'reserved')),
  notes text,
  metadata jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Orders table (state-based, packs of 10)
create table public.orders (
  id uuid default uuid_generate_v4() primary key,
  agent_id uuid not null references public.users(id),
  states text[] not null,
  quantity integer not null check (quantity > 0),
  amount integer not null,
  status text not null default 'pending' check (status in ('pending', 'processing', 'fulfilled', 'cancelled')),
  stripe_session_id text,
  stripe_payment_intent text,
  fulfilled_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Lead assignments (junction table)
create table public.lead_assignments (
  id uuid default uuid_generate_v4() primary key,
  lead_id uuid not null references public.leads(id),
  order_id uuid not null references public.orders(id),
  agent_id uuid not null references public.users(id),
  assigned_at timestamptz not null default now(),
  unique(lead_id, agent_id)
);

-- Lead requests (agents request specific leads they want)
create table public.lead_requests (
  id uuid default uuid_generate_v4() primary key,
  agent_id uuid not null references public.users(id),
  name text,
  email text,
  phone text,
  state text,
  notes text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

-- Integrations
create table public.integrations (
  id uuid default uuid_generate_v4() primary key,
  type text not null check (type in ('csv', 'google_drive', 'supabase', 'gohighlevel')),
  name text not null,
  config jsonb not null default '{}',
  is_active boolean not null default false,
  last_sync_at timestamptz,
  created_at timestamptz not null default now()
);

-- Sync logs
create table public.sync_logs (
  id uuid default uuid_generate_v4() primary key,
  integration_id uuid not null references public.integrations(id),
  status text not null check (status in ('success', 'error')),
  records_synced integer not null default 0,
  error_message text,
  created_at timestamptz not null default now()
);

-- Audit logs
create table public.audit_logs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid not null references public.users(id),
  action text not null,
  entity_type text not null,
  entity_id text not null,
  details jsonb,
  created_at timestamptz not null default now()
);

-- Indexes
create index idx_leads_state on public.leads(state);
create index idx_leads_status on public.leads(status);
create index idx_leads_sold_status on public.leads(sold_status);
create index idx_leads_assigned_to on public.leads(assigned_to);
create index idx_orders_agent_id on public.orders(agent_id);
create index idx_orders_status on public.orders(status);
create index idx_orders_states on public.orders using gin(states);
create index idx_lead_assignments_agent on public.lead_assignments(agent_id);
create index idx_lead_assignments_order on public.lead_assignments(order_id);
create index idx_lead_requests_agent on public.lead_requests(agent_id);
create index idx_lead_requests_status on public.lead_requests(status);
create index idx_audit_logs_user on public.audit_logs(user_id);
create index idx_audit_logs_entity on public.audit_logs(entity_type, entity_id);

-- Row Level Security
alter table public.users enable row level security;
alter table public.leads enable row level security;
alter table public.orders enable row level security;
alter table public.lead_assignments enable row level security;
alter table public.lead_requests enable row level security;
alter table public.integrations enable row level security;
alter table public.sync_logs enable row level security;
alter table public.audit_logs enable row level security;

-- Users policies
create policy "Users can read own profile"
  on public.users for select using (auth.uid() = id);

create policy "Admins can read all users"
  on public.users for select using (
    exists (select 1 from public.users where id = auth.uid() and role = 'admin')
  );

create policy "Users can update own profile"
  on public.users for update using (auth.uid() = id);

create policy "Admins can update any user"
  on public.users for update using (
    exists (select 1 from public.users where id = auth.uid() and role = 'admin')
  );

-- Leads policies
create policy "Agents can read assigned leads"
  on public.leads for select using (assigned_to = auth.uid());

create policy "Admins can read all leads"
  on public.leads for select using (
    exists (select 1 from public.users where id = auth.uid() and role = 'admin')
  );

create policy "Admins can insert leads"
  on public.leads for insert with check (
    exists (select 1 from public.users where id = auth.uid() and role = 'admin')
  );

create policy "Admins can update leads"
  on public.leads for update using (
    exists (select 1 from public.users where id = auth.uid() and role = 'admin')
  );

create policy "Agents can update assigned lead status"
  on public.leads for update using (assigned_to = auth.uid());

create policy "Admins can delete leads"
  on public.leads for delete using (
    exists (select 1 from public.users where id = auth.uid() and role = 'admin')
  );

-- Orders policies
create policy "Agents can read own orders"
  on public.orders for select using (agent_id = auth.uid());

create policy "Admins can read all orders"
  on public.orders for select using (
    exists (select 1 from public.users where id = auth.uid() and role = 'admin')
  );

create policy "Agents can insert orders"
  on public.orders for insert with check (agent_id = auth.uid());

create policy "Admins can update orders"
  on public.orders for update using (
    exists (select 1 from public.users where id = auth.uid() and role = 'admin')
  );

-- Lead assignments policies
create policy "Agents can read own assignments"
  on public.lead_assignments for select using (agent_id = auth.uid());

create policy "Admins can manage assignments"
  on public.lead_assignments for all using (
    exists (select 1 from public.users where id = auth.uid() and role = 'admin')
  );

-- Lead requests policies
create policy "Agents can read own requests"
  on public.lead_requests for select using (agent_id = auth.uid());

create policy "Agents can create requests"
  on public.lead_requests for insert with check (agent_id = auth.uid());

create policy "Admins can manage all requests"
  on public.lead_requests for all using (
    exists (select 1 from public.users where id = auth.uid() and role = 'admin')
  );

-- Integrations policies (admin only)
create policy "Admins can manage integrations"
  on public.integrations for all using (
    exists (select 1 from public.users where id = auth.uid() and role = 'admin')
  );

-- Sync logs policies (admin only)
create policy "Admins can read sync logs"
  on public.sync_logs for select using (
    exists (select 1 from public.users where id = auth.uid() and role = 'admin')
  );

-- Audit logs policies (admin only)
create policy "Admins can read audit logs"
  on public.audit_logs for select using (
    exists (select 1 from public.users where id = auth.uid() and role = 'admin')
  );

-- Function to create user profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', 'User'),
    coalesce(new.raw_user_meta_data->>'role', 'agent')
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Auto-update updated_at timestamps
create or replace function public.update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger users_updated_at
  before update on public.users
  for each row execute procedure public.update_updated_at();

create trigger leads_updated_at
  before update on public.leads
  for each row execute procedure public.update_updated_at();

create trigger orders_updated_at
  before update on public.orders
  for each row execute procedure public.update_updated_at();
