export type Market = {
  id: string;
  name: string;
  subtitle: string;
  image_url: string;
  sort_order: number;
  created_at: string;
};

export type Product = {
  id: string;
  name: string;
  name_cn: string;
  description: string;
  image_url: string;
  category: 'main' | 'side';
  price_text: string;
  specification: string;
  shelf_life: string;
  how_to_consume: string;
  tags: string[];
  sort_order: number;
  market_id: string | null;
  slug: string;
  tag_label: string;
  created_at: string;
};

export type Profile = {
  id: string;
  name: string;
  bio: string;
  avatar_url: string;
  role: string;
  pass_number: string;
  pass_valid_until: string;
  created_at: string;
};

export type SampleRequest = {
  id: string;
  profile_id: string | null;
  company_name: string;
  contact_name: string;
  business_type: string;
  email: string;
  phone: string;
  require_quotation: boolean;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
};

export type SampleRequestItem = {
  id: string;
  request_id: string;
  product_id: string;
  count: number;
  product?: Product;
  created_at: string;
};

export type RequestListItem = {
  id: string;
  name: string;
  desc: string;
  image: string;
  count: number;
  slug: string;
  productId: string | null;
};

export type TastingPassData = {
  id: string;
  profile_id: string;
  pass_number: string;
  qr_code_url: string;
  valid_until: string;
  status: 'active' | 'expired' | 'used';
  created_at: string;
};
