import { supabase } from './supabase';
import type { UserProfile } from './types';

// Generate a unique shop ID
export function generateShopId(): string {
  return `shop_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// Create a new shop for a client
export async function createShop(userId: string, shopName: string): Promise<UserProfile> {
  const shopId = generateShopId();

  const { data, error } = await supabase
    .from('profiles')
    .update({
      shop_id: shopId,
      shop_name: shopName
    })
    .eq('id', userId)
    .select()
    .single();

  if (error) {
    console.error('Error creating shop:', error);
    throw new Error('Could not create shop.');
  }

  return {
    id: data.id,
    fullName: data.full_name,
    avatarUrl: data.avatar_url,
    role: data.role,
    shopId: data.shop_id,
    shopName: data.shop_name
  };
}

// Get shop by ID
export async function getShopById(shopId: string): Promise<UserProfile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('shop_id', shopId)
    .single();

  if (error) {
    console.error('Error fetching shop:', error);
    return null;
  }

  return {
    id: data.id,
    fullName: data.full_name,
    avatarUrl: data.avatar_url,
    role: data.role,
    shopId: data.shop_id,
    shopName: data.shop_name
  };
}

// Get user's shop profile
export async function getUserShopProfile(userId: string): Promise<UserProfile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('Error fetching user shop profile:', error);
    return null;
  }

  return {
    id: data.id,
    fullName: data.full_name,
    avatarUrl: data.avatar_url,
    role: data.role,
    shopId: data.shop_id,
    shopName: data.shop_name
  };
}