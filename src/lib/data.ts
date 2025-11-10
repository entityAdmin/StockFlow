import { supabase } from './supabase';
import type { Product, Sale, UserProfile } from './types';

// =================================
// Product Functions
// =================================

export async function getProducts(userId: string): Promise<Product[]> {
    const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('user_id', userId);

    if (error) {
        console.error('Error fetching products:', error);
        throw new Error('Could not fetch products.');
    }

    return data || [];
}

export async function getProductById(productId: string): Promise<Product | null> {
    const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', productId)
        .single();

    if (error) {
        console.error('Error fetching product:', error);
        return null;
    }

    return data;
}

export async function createProduct(productData: Omit<Product, 'id' | 'createdAt'>): Promise<Product> {
    const { data, error } = await supabase
        .from('products')
        .insert([productData])
        .select()
        .single();

    if (error) {
        console.error('Error creating product:', error);
        throw new Error('Could not create product.');
    }

    return data;
}

export async function updateProduct(productId: string, productData: Partial<Product>): Promise<Product> {
    const { data, error } = await supabase
        .from('products')
        .update(productData)
        .eq('id', productId)
        .select()
        .single();

    if (error) {
        console.error('Error updating product:', error);
        throw new Error('Could not update product.');
    }

    return data;
}

export async function deleteProduct(productId: string): Promise<void> {
    const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', productId);

    if (error) {
        console.error('Error deleting product:', error);
        throw new Error('Could not delete product.');
    }
}


// =================================
// Sale Functions
// =================================

export async function getSales(userId: string): Promise<Sale[]> {
    const { data, error } = await supabase
        .from('sales')
        .select(`
            *,
            saleItems:sale_items(*)
        `)
        .eq('user_id', userId);

    if (error) {
        console.error('Error fetching sales:', error);
        throw new Error('Could not fetch sales.');
    }

    return data || [];
}


// =================================
// User & Profile Functions
// =================================

export async function getUserProfile(userId: string): Promise<UserProfile | null> {
    const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

    if (error) {
        console.error('Error fetching user profile:', error);
        return null;
    }

    return data;
}


// =================================
// Chart Data Functions
// =================================

export async function getMonthlySalesChartData(userId: string): Promise<{ date: string, sales: number }[]> {
    const { data, error } = await supabase.rpc('get_monthly_sales_for_user', { p_user_id: userId });

    if (error) {
        console.error('Error fetching chart data:', error);
        throw new Error('Could not fetch chart data.');
    }

    // Format data for the chart
    return data.map(item => ({
        date: new Date(item.month_start).toLocaleString('default', { month: 'short' }),
        sales: item.total_sales,
    }));
}
