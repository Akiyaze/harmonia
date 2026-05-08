import { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import type { Market, Product, Profile, TastingPassData } from './types';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('products')
      .select('*')
      .order('sort_order', { ascending: true })
      .then(({ data, error }) => {
        if (error) {
          console.error('Failed to fetch products:', error);
        } else if (data) {
          setProducts(data);
        }
        setLoading(false);
      });
  }, []);

  return { products, loading };
}

export function useProductsByCategory(category: 'main' | 'side') {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('products')
      .select('*')
      .eq('category', category)
      .order('sort_order', { ascending: true })
      .then(({ data, error }) => {
        if (error) {
          console.error('Failed to fetch products:', error);
        } else if (data) {
          setProducts(data);
        }
        setLoading(false);
      });
  }, [category]);

  return { products, loading };
}

export function useProductBySlug(slug: string) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('products')
      .select('*')
      .eq('slug', slug)
      .single()
      .then(({ data, error }) => {
        if (error) {
          console.error('Failed to fetch product:', error);
        } else if (data) {
          setProduct(data);
        }
        setLoading(false);
      });
  }, [slug]);

  return { product, loading };
}

export function useMarkets() {
  const [markets, setMarkets] = useState<Market[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('markets')
      .select('*')
      .order('sort_order', { ascending: true })
      .then(({ data, error }) => {
        if (error) {
          console.error('Failed to fetch markets:', error);
        } else if (data) {
          setMarkets(data);
        }
        setLoading(false);
      });
  }, []);

  return { markets, loading };
}

export function useProfile(id: string = 'u1') {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('profiles')
      .select('*')
      .eq('id', id)
      .single()
      .then(({ data, error }) => {
        if (error) {
          console.error('Failed to fetch profile:', error);
        } else if (data) {
          setProfile(data);
        }
        setLoading(false);
      });
  }, [id]);

  return { profile, loading };
}

export function useTastingPass(profileId: string = 'u1') {
  const [pass, setPass] = useState<TastingPassData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('tasting_passes')
      .select('*')
      .eq('profile_id', profileId)
      .single()
      .then(({ data, error }) => {
        if (error) {
          console.error('Failed to fetch tasting pass:', error);
        } else if (data) {
          setPass(data);
        }
        setLoading(false);
      });
  }, [profileId]);

  return { pass, loading };
}

export function useLatestRequest() {
  const [request, setRequest] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('sample_requests')
      .select('*, sample_request_items(*)')
      .order('created_at', { ascending: false })
      .limit(1)
      .single()
      .then(({ data, error }) => {
        if (error) {
          console.error('Failed to fetch latest request:', error);
        } else if (data) {
          setRequest(data);
        }
        setLoading(false);
      });
  }, []);

  return { request, loading };
}
