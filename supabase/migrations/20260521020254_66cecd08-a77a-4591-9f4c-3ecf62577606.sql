
-- Roles enum + table
create type public.app_role as enum ('admin', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);

alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = _user_id and role = _role
  )
$$;

create policy "users view their roles"
on public.user_roles for select to authenticated
using (auth.uid() = user_id);

create policy "admins manage roles"
on public.user_roles for all to authenticated
using (public.has_role(auth.uid(), 'admin'))
with check (public.has_role(auth.uid(), 'admin'));

-- Places
create type public.place_category as enum ('hospital','surgery','dentistry','pharmacy','trauma','clinic');

create table public.places (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category place_category not null,
  address text not null,
  phone text not null,
  lat double precision not null,
  lng double precision not null,
  city text not null,
  hours text not null default 'Круглосуточно',
  open_now boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.places enable row level security;

create policy "places are public"
on public.places for select using (true);

create policy "admins insert places"
on public.places for insert to authenticated
with check (public.has_role(auth.uid(), 'admin'));

create policy "admins update places"
on public.places for update to authenticated
using (public.has_role(auth.uid(), 'admin'))
with check (public.has_role(auth.uid(), 'admin'));

create policy "admins delete places"
on public.places for delete to authenticated
using (public.has_role(auth.uid(), 'admin'));

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

create trigger places_touch_updated_at
before update on public.places
for each row execute function public.touch_updated_at();

-- Seed
insert into public.places (name, category, address, phone, lat, lng, city, open_now, hours) values
('Национальный госпиталь МЗ КР','hospital','ул. Тоголок Молдо 1, Бишкек','+996 312 625 679',42.8746,74.5698,'Бишкек',true,'Круглосуточно'),
('Городская клиническая больница №1','hospital','ул. Фучика 15, Бишкек','+996 312 545 412',42.8521,74.5912,'Бишкек',true,'Круглосуточно'),
('Бишкекский научно-исследовательский центр травматологии','trauma','ул. Байтик Баатыра 1, Бишкек','+996 312 545 075',42.8412,74.6201,'Бишкек',true,'Круглосуточно'),
('Республиканский научный центр хирургии','surgery','ул. 3-я Линия 25, Бишкек','+996 312 661 094',42.8689,74.5563,'Бишкек',true,'08:00 — 20:00'),
('Неман — стоматологическая клиника','dentistry','пр. Чуй 219, Бишкек','+996 555 901 222',42.8762,74.6042,'Бишкек',true,'09:00 — 21:00'),
('Денталюкс','dentistry','ул. Манаса 40, Бишкек','+996 312 906 060',42.8702,74.5891,'Бишкек',false,'09:00 — 19:00'),
('Аптека Неман 24/7','pharmacy','пр. Чуй 150, Бишкек','+996 312 314 314',42.8755,74.5912,'Бишкек',true,'Круглосуточно'),
('Аптека Vefa','pharmacy','ТЦ Vefa Center, Бишкек','+996 312 970 200',42.8612,74.6033,'Бишкек',true,'10:00 — 22:00'),
('Поликлиника №6','clinic','ул. Ахунбаева 92, Бишкек','+996 312 542 011',42.8341,74.6112,'Бишкек',true,'08:00 — 18:00'),
('Поликлиника №1','clinic','ул. Киевская 110, Бишкек','+996 312 661 213',42.8765,74.5821,'Бишкек',true,'08:00 — 18:00'),
('Медицинский центр Бикард','hospital','ул. Юнусалиева 197, Бишкек','+996 312 510 110',42.8431,74.5982,'Бишкек',true,'Круглосуточно'),
('Ошская областная больница','hospital','ул. Курманжан Датки 326, Ош','+996 3222 55 600',40.5283,72.7985,'Ош',true,'Круглосуточно'),
('Травмпункт ГКБ №1','trauma','ул. Фучика 15, Бишкек','+996 312 545 412',42.8525,74.5915,'Бишкек',true,'Круглосуточно'),
('Аптека Народная','pharmacy','ул. Московская 172, Бишкек','+996 312 900 555',42.8721,74.5755,'Бишкек',true,'08:00 — 23:00'),
('Стоматология Family Dent','dentistry','ул. Боконбаева 99, Бишкек','+996 770 123 456',42.8689,74.5961,'Бишкек',true,'09:00 — 20:00'),
('Каракольская областная больница','hospital','ул. Гагарина 130, Каракол','+996 3922 51 234',42.4901,78.3934,'Каракол',true,'Круглосуточно');
