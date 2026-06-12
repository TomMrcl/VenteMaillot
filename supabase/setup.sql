-- ============================================================
-- FORZA STUDIO — Setup Supabase
--
-- Étapes :
--   1. Ouvre : supabase.com > ton projet > SQL Editor
--   2. Colle ce script et clique "Run"
--   3. Va dans Authentication > Users > Add user
--      Crée ton compte admin (email + mot de passe)
-- ============================================================


-- ─── Table PRODUCTS ──────────────────────────────────────────────────────────

create table if not exists products (
  id          text          primary key,
  name        text          not null,
  cat         text          not null,
  price       numeric(10,2) not null,
  description text          not null default '',
  colors      text[]        not null default '{}',
  sizes       text[]        not null default '{}',
  sold_sizes  text[]        not null default '{}',
  images      text[]        not null default '{}',
  badge       text,
  best        boolean       not null default false,
  stock       integer       not null default 0,
  status      text          not null default 'Actif',
  created_at  timestamptz   not null default now()
);


-- ─── Table ORDERS ────────────────────────────────────────────────────────────

create table if not exists orders (
  id                text          primary key,
  customer_email    text          not null,
  customer_name     text,
  items             jsonb         not null default '[]',
  subtotal          numeric(10,2) not null,
  shipping          numeric(10,2) not null default 0,
  total             numeric(10,2) not null,
  status            text          not null default 'En attente',
  stripe_payment_id text,
  created_at        timestamptz   not null default now()
);


-- ─── Row Level Security ──────────────────────────────────────────────────────

alter table products enable row level security;
alter table orders   enable row level security;

-- Produits : lecture publique, écriture admin seulement
create policy "products_read"         on products for select              using (true);
create policy "products_insert_admin" on products for insert to authenticated with check (true);
create policy "products_update_admin" on products for update to authenticated using (true);
create policy "products_delete_admin" on products for delete to authenticated using (true);

-- Commandes : ajout public (checkout client), lecture/modif admin
create policy "orders_insert_all"     on orders for insert              with check (true);
create policy "orders_read_admin"     on orders for select to authenticated using (true);
create policy "orders_update_admin"   on orders for update to authenticated using (true);


-- ─── Données initiales (catalogue de départ) ─────────────────────────────────

insert into products (id, name, cat, price, description, colors, sizes, sold_sizes, badge, best, stock, status)
values
  ('numero-10',          'Numéro 10',     'Tee oversize',  49, 'Hommage au meneur de jeu. Coton lourd 240g/m², coupe oversize, sérigraphie dos floquée « 10 ».',
   ARRAY['black','bone','amber'],   ARRAY['XS','S','M','L','XL','XXL'], ARRAY[]::text[], 'NEW',  true,  42, 'Actif'),

  ('vestiaire',          'Vestiaire',     'Tee classique', 39, 'L''odeur du liniment et des crampons. Jersey peigné, col côtelé renforcé, broderie poitrine.',
   ARRAY['bone','grey','navy'],     ARRAY['XS','S','M','L','XL','XXL'], ARRAY['XS'],     'NEW',  true,  88, 'Actif'),

  ('tifo',               'Tifo',          'Tee graphique', 55, 'La chorégraphie du virage figée sur le tissu. Impression all-over, finition mate.',
   ARRAY['black','blood','amber'],  ARRAY['XS','S','M','L','XL','XXL'], ARRAY[]::text[], null,   true,  17, 'Actif'),

  ('contre-pied',        'Contre-Pied',   'Tee oversize',  52, 'Changement de rythme. Coupe boxy, manches tombantes, patch tissé latéral.',
   ARRAY['navy','bone','black'],    ARRAY['XS','S','M','L','XL','XXL'], ARRAY['XXL'],    'NEW',  false, 31, 'Actif'),

  ('ultras',             'Ultras',        'Tee graphique', 49, 'Pour ceux qui chantent jusqu''au bout. Coton bio 220g, typographie condensée dos.',
   ARRAY['black','blood'],          ARRAY['XS','S','M','L','XL','XXL'], ARRAY[]::text[], null,   true,  64, 'Actif'),

  ('prolongations',      'Prolongations', 'Tee classique', 42, '90 minutes ne suffisent jamais. Maille douce, coupe regular, étiquette woven.',
   ARRAY['forest','bone','black'],  ARRAY['XS','S','M','L','XL','XXL'], ARRAY[]::text[], null,   false, 73, 'Actif'),

  ('derby',              'Derby',         'Tee oversize',  54, 'Le match qui divise la ville. Coton lourd, col rond travaillé, flocage bi-ton.',
   ARRAY['sky','navy','bone'],      ARRAY['XS','S','M','L','XL','XXL'], ARRAY['XS','S'], null,   false,  9, 'Stock faible'),

  ('but-vainqueur',      'But Vainqueur', 'Tee graphique', 59, 'La 90e+4. Sérigraphie or signature, coupe premium, ourlet renforcé.',
   ARRAY['amber','black','bone'],   ARRAY['XS','S','M','L','XL','XXL'], ARRAY[]::text[], 'NEW',  true,  25, 'Actif'),

  ('hors-jeu',           'Hors-Jeu',      'Tee classique', 39, 'À une foulée près. Jersey léger 180g, coupe ajustée, print discret cœur.',
   ARRAY['grey','black','bone'],    ARRAY['XS','S','M','L','XL','XXL'], ARRAY[]::text[], null,   false, 51, 'Actif'),

  ('troisieme-mi-temps', '3e Mi-Temps',   'Tee oversize',  47, 'Le vrai match commence après. Coupe relax, poche poitrine, broderie ton sur ton.',
   ARRAY['blood','bone','forest'],  ARRAY['XS','S','M','L','XL','XXL'], ARRAY[]::text[], null,   false, 38, 'Actif'),

  ('capitaine',          'Capitaine',     'Tee classique', 45, 'Le brassard se mérite. Maille structurée, col renforcé, écusson brodé bras.',
   ARRAY['navy','amber','black'],   ARRAY['XS','S','M','L','XL','XXL'], ARRAY['L'],      null,   false,  0, 'Rupture'),

  ('maillot-09',         'Maillot 09',    'Tee graphique', 56, 'L''avant-centre numéro 9. Inspiration jersey rétro, rayures tissées, flocage dorsal.',
   ARRAY['bone','blood','black'],   ARRAY['XS','S','M','L','XL','XXL'], ARRAY[]::text[], 'NEW',  true,  22, 'Actif')

on conflict (id) do nothing;
