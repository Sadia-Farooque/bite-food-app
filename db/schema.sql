create table products (
  id bigint generated always as identity primary key,
  name text not null, description text, category text, image_url text,
  price numeric(10,2) not null, stock int not null default 0,
  created_at timestamptz default now()
);
create table cart_items (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users,
  product_id bigint references products on delete cascade,
  quantity int not null default 1 check (quantity > 0),
  unique (user_id, product_id)
);
create table orders (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users,
  total numeric(10,2) not null, address text, phone text,
  status text default 'placed', created_at timestamptz default now()
);
create table order_items (
  id bigint generated always as identity primary key,
  order_id bigint references orders on delete cascade,
  product_id bigint references products,
  quantity int not null, price numeric(10,2) not null
);

alter table products enable row level security;
alter table cart_items enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;

create policy "read products" on products for select using (true);
create policy "manage products" on products for all to authenticated using (true) with check (true);
create policy "own cart" on cart_items for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own orders" on orders for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own order items" on order_items for all to authenticated
  using (exists (select 1 from orders o where o.id = order_id and o.user_id = auth.uid()))
  with check (exists (select 1 from orders o where o.id = order_id and o.user_id = auth.uid()));

insert into products (name, description, category, price, stock, image_url) values
('Smash Burger','Double patty, cheddar, house sauce','Burgers',850,20,'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600'),
('Zinger Wrap','Crispy chicken, garlic mayo','Wraps',650,25,'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600'),
('Margherita Pizza','Fresh mozzarella, basil','Pizza',1200,15,'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600'),
('Loaded Fries','Cheese sauce, jalapeños','Sides',450,30,'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600'),
('Chocolate Shake','Thick and creamy','Drinks',500,20,'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600');

grant usage on schema public to anon, authenticated;
grant select on public.products to anon, authenticated;
grant select, insert, update, delete on public.products, public.cart_items, public.orders, public.order_items to authenticated;
grant usage, select on all sequences in schema public to anon, authenticated;

alter table order_items drop constraint order_items_product_id_fkey;
alter table order_items add constraint order_items_product_id_fkey
  foreign key (product_id) references products(id) on delete set null;

  create table admins (email text primary key);
alter table admins enable row level security;
grant select on admins to authenticated;
insert into admins (email) values ('bacha200706@gmail.com');

create policy "see own admin row" on admins for select to authenticated
  using (email = auth.jwt() ->> 'email');

-- only admins can create/update/delete products
drop policy "manage products" on products;
create policy "admins manage products" on products for all to authenticated
  using (exists (select 1 from admins a where a.email = auth.jwt() ->> 'email'))
  with check (exists (select 1 from admins a where a.email = auth.jwt() ->> 'email'));

-- checkout reduces stock safely through a function (normal users can't edit products directly)
create or replace function decrement_stock(pid bigint, qty int)
returns void language sql security definer set search_path = public as $$
  update products set stock = greatest(stock - qty, 0) where id = pid;
$$;
grant execute on function decrement_stock(bigint, int) to authenticated;

-- admins can see and update ALL orders (for order management)
create policy "admins read all orders" on orders for select to authenticated
  using (exists (select 1 from admins a where a.email = auth.jwt() ->> 'email'));
create policy "admins update orders" on orders for update to authenticated
  using (exists (select 1 from admins a where a.email = auth.jwt() ->> 'email'));
create policy "admins read all order items" on order_items for select to authenticated
  using (exists (select 1 from admins a where a.email = auth.jwt() ->> 'email'));