import { supabase } from './supabase';
import type { Product, Sale, SaleItem, UserProfile } from './types';

// =================================
// Product Functions
// =================================

export async function getProducts(shopId: string): Promise<Product[]> {
    const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('shop_id', shopId);

    if (error) {
        console.error('Error fetching products:', error);
        throw new Error('Could not fetch products.');
    }

    return data || [];
}

export async function getAllProducts(): Promise<Product[]> {
    const { data, error } = await supabase
        .from('products')
        .select('*');

    if (error) {
        console.error('Error fetching all products:', error);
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

export async function getSales(shopId: string): Promise<Sale[]> {
    const { data, error } = await supabase
        .from('sales')
        .select(`
            *,
            saleItems:sale_items(*)
        `)
        .eq('shop_id', shopId);

    if (error) {
        console.error('Error fetching sales:', error);
        throw new Error('Could not fetch sales.');
    }

    return data || [];
}

export async function getAllSales(): Promise<Sale[]> {
    const { data, error } = await supabase
        .from('sales')
        .select(`
            *,
            saleItems:sale_items(*)
        `);

    if (error) {
        console.error('Error fetching all sales:', error);
        throw new Error('Could not fetch sales.');
    }

    return data || [];
}

export async function createSale(saleData: Omit<Sale, 'id' | 'createdAt' | 'saleItems'> & { saleItems: Omit<SaleItem, 'id' | 'saleId'>[] }): Promise<Sale> {
    // Insert sale
    const { data: sale, error: saleError } = await supabase
        .from('sales')
        .insert([{
            total: saleData.total,
            payment_method: saleData.paymentMethod,
            shop_id: saleData.shopId,
            user_id: saleData.userId
        }])
        .select()
        .single();

    if (saleError || !sale) {
        console.error('Error creating sale:', saleError);
        throw new Error('Could not create sale.');
    }

    // Insert sale items
    const saleItemsData = saleData.saleItems.map(item => ({
        sale_id: sale.id,
        product_id: item.productId,
        quantity: item.quantity,
        price: item.price,
    }));

    const { error: itemsError } = await supabase
        .from('sale_items')
        .insert(saleItemsData);

    if (itemsError) {
        console.error('Error creating sale items:', itemsError);
        throw new Error('Could not create sale items.');
    }

    return {
        ...sale,
        saleItems: saleData.saleItems.map((item, index) => ({
            ...item,
            id: '', // Will be set by DB, but for type
            saleId: sale.id
        }))
    };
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

    return {
        id: data.id,
        fullName: data.full_name,
        avatarUrl: data.avatar_url,
        role: data.role,
        shopId: data.shop_id,
        shopName: data.shop_name
    };
}


// =================================
// Chart Data Functions
// =================================

export async function getMonthlySalesChartData(shopId: string): Promise<{ date: string, sales: number }[]> {
    // Alternative implementation without RPC function
    const { data, error } = await supabase
        .from('sales')
        .select('created_at, total')
        .eq('shop_id', shopId)
        .gte('created_at', new Date(new Date().getFullYear(), new Date().getMonth() - 11, 1).toISOString());

    if (error) {
        console.error('Error fetching chart data:', error);
        // Return empty array instead of throwing error
        return [];
    }

    // Group by month and sum sales
    const monthlyData: { [key: string]: number } = {};
    data?.forEach(sale => {
        const date = new Date(sale.created_at);
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        monthlyData[monthKey] = (monthlyData[monthKey] || 0) + sale.total;
    });

    // Convert to chart format
    const result = [];
    for (let i = 11; i >= 0; i--) {
        const date = new Date();
        date.setMonth(date.getMonth() - i);
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        result.push({
            date: date.toLocaleString('default', { month: 'short' }),
            sales: monthlyData[monthKey] || 0
        });
    }

    return result;
}
