-- ============================================
-- HARMONIA 小程序 Supabase 数据库建表脚本
-- 请在 Supabase SQL Editor 中执行此脚本
-- ============================================

-- 1. 市场表
CREATE TABLE IF NOT EXISTS markets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  subtitle TEXT NOT NULL DEFAULT 'Browse Series',
  image_url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. 产品表
CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  name_cn TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('main', 'side')),
  price_text TEXT NOT NULL DEFAULT 'Inquire for Price',
  specification TEXT NOT NULL DEFAULT '',
  shelf_life TEXT NOT NULL DEFAULT '',
  how_to_consume TEXT NOT NULL DEFAULT '',
  tags TEXT[] DEFAULT '{}',
  tag_label TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  market_id UUID REFERENCES markets(id),
  slug TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. 用户资料表
CREATE TABLE IF NOT EXISTS profiles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  bio TEXT NOT NULL DEFAULT '',
  avatar_url TEXT NOT NULL DEFAULT '',
  role TEXT NOT NULL DEFAULT 'Account Manager',
  pass_number TEXT NOT NULL UNIQUE,
  pass_valid_until DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 4. 样本申请表
CREATE TABLE IF NOT EXISTS sample_requests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  profile_id UUID REFERENCES profiles(id),
  company_name TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  business_type TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  require_quotation BOOLEAN NOT NULL DEFAULT false,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 5. 样本申请明细表
CREATE TABLE IF NOT EXISTS sample_request_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  request_id UUID REFERENCES sample_requests(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  count INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 6. 品鉴通行证表
CREATE TABLE IF NOT EXISTS tasting_passes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  profile_id UUID REFERENCES profiles(id),
  pass_number TEXT NOT NULL UNIQUE,
  qr_code_url TEXT NOT NULL DEFAULT '',
  valid_until DATE NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'expired', 'used')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- RLS (Row Level Security) 策略 - 允许匿名读取
-- ============================================

ALTER TABLE markets ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE sample_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE sample_request_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasting_passes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read on markets" ON markets FOR SELECT TO anon USING (true);
CREATE POLICY "Allow public read on products" ON products FOR SELECT TO anon USING (true);
CREATE POLICY "Allow public read on profiles" ON profiles FOR SELECT TO anon USING (true);
CREATE POLICY "Allow public insert on sample_requests" ON sample_requests FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "Allow public read on sample_requests" ON sample_requests FOR SELECT TO anon USING (true);
CREATE POLICY "Allow public insert on sample_request_items" ON sample_request_items FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "Allow public read on sample_request_items" ON sample_request_items FOR SELECT TO anon USING (true);
CREATE POLICY "Allow public read on tasting_passes" ON tasting_passes FOR SELECT TO anon USING (true);

-- ============================================
-- 初始种子数据
-- ============================================

INSERT INTO markets (id, name, subtitle, image_url, sort_order) VALUES
  ('m1', 'Applicable to the Japanese market', 'Browse Series', '/imports/MarketSelection-1/7d5ab65af0a506d3c55d22416e7aaeedb9eacf5d.png', 1),
  ('m2', 'Applicable to the ASEAN market', 'Browse Series', '/imports/MarketSelection-1/84b3f0c24d32f1ae315d0de8e62183a076216287.png', 2),
  ('m3', 'Special Gift Box Series', 'Browse Series', '/imports/MarketSelection-1/6339fb24fc7b612a818b976910a17a697958965f.png', 3);

INSERT INTO products (id, name, name_cn, description, image_url, category, price_text, specification, shelf_life, how_to_consume, tags, tag_label, sort_order, market_id, slug) VALUES
  ('p1', 'Braised Beef Shank in Sauce', '酱藏慢卤牛腱', 'Crafted for the discerning palate, this deeply aromatic cut presents a masterful balance of rich soy infusion and clear, tender muscle texture. Slow-braised to preserve its structural integrity while ensuring a melt-in-the-mouth savory finish, it serves as an impeccable centerpiece for high-end retail or premium gifting assortments.', '/imports/ProductDetail-6/17caac3a5c3fbde7a306839a315a012d42b50dee.png', 'main', 'Inquire for Price', '180g / 320g', '12 months (frozen)', 'eat after heating', '{"Recommendations","Gift box compatibility","Retail chain"}', 'Featured Highlights', 1, 'm1', 'beef-shank'),
  ('p2', 'Spicy Crispy Braised Pig Ears', '椒香脆卤猪耳', 'Picked and air-freighted on the same day, they have a crisp and sweet taste, suitable for cold dishes or stir-frying.', '/imports/ProductDetail-4-1/0b03dfd18cfd94f75d68b84dece7027bd56f5a3a.png', 'main', 'Inquire for Price', '600g/portion', '12 months (frozen)', 'eat after heating', '{"Featured Highlights"}', 'Organic Origin', 2, 'm1', 'pig-ears'),
  ('p3', 'Amber Soft Braised Meat Slices', '琥珀柔卤肉片', 'Handcrafted and suitable for long slow cooking, the meat is tender and rich in collagen.', '/imports/ProductDetail-5-1/adc8d5a8896734f520d652b27ade6f92df02c0a3.png', 'main', 'Inquire for Price', '500g/portion', '12 months (frozen)', 'eat after heating', '{"Hot Selling Exports"}', 'Featured Highlights', 3, 'm2', 'meat-slices'),
  ('p4', 'Lotus Root Slices', '玉润藕片', 'Fresh and crisp lotus root slices, perfect for cold dishes or as a side.', '/imports/ProductDetail-1-1/a4ac2f5413f5809c6a39af34c4cc0fb20e738e9b.png', 'side', 'Inquire for Price', '250g/portion', '6 months (refrigerated)', 'ready to eat', '{"Vegetarian"}', 'Vegetarian', 4, 'm2', 'lotus-root'),
  ('p5', 'Green Bean', '翠绿豆角', 'Tender green beans, carefully selected and processed.', '/imports/ProductDetail-2-1/d76e4986b37442d499936e3f81d009e47d17ece5.png', 'side', 'Inquire for Price', '300g/portion', '6 months (refrigerated)', 'eat after heating', '{"Vegetarian"}', 'Vegetarian', 5, 'm2', 'green-bean'),
  ('p6', 'Broccoli', '翡翠西兰花', 'Premium broccoli florets, quick-frozen to preserve freshness.', '/imports/ProductDetail-3-1/55f18df203ba7ef7163b2a012cece09e5234ead4.png', 'side', 'Inquire for Price', '350g/portion', '6 months (refrigerated)', 'eat after heating', '{"Vegetarian"}', 'Vegetarian', 6, 'm3', 'broccoli');

INSERT INTO profiles (id, name, bio, avatar_url, role, pass_number, pass_valid_until) VALUES
  ('u1', 'Li ZiYANG', 'Be a good person', '/imports/我的通行证/da2b33ad9316e601d87eeff98368a05f59e5ad53.png', 'Account Manager', 'HM-8842-VX', '2026-11-30');

INSERT INTO tasting_passes (id, profile_id, pass_number, qr_code_url, valid_until, status) VALUES
  ('tp1', 'u1', 'HM-8842-VX', '/imports/TastingPass-1/aeb56c6f4ba89d93ea02c98d0ff6abbfc9f788d4.png', '2026-11-30', 'active');
