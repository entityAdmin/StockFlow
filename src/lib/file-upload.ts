import { supabase } from './supabase';

// Upload product image to Supabase storage
export async function uploadProductImage(file: File, shopId: string, productName: string): Promise<string> {
  try {
    // Create a unique filename
    const fileExt = file.name.split('.').pop();
    const fileName = `${productName.replace(/[^a-zA-Z0-9]/g, '_')}_${Date.now()}.${fileExt}`;
    const filePath = `inventory/${shopId}/${fileName}`;

    // Upload file to Supabase storage
    const { data, error } = await supabase.storage
      .from('files')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (error) {
      console.error('Error uploading file:', error);
      throw new Error('Failed to upload image');
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('files')
      .getPublicUrl(filePath);

    return publicUrl;
  } catch (error) {
    console.error('Upload error:', error);
    throw new Error('Failed to upload product image');
  }
}

// Delete product image from Supabase storage
export async function deleteProductImage(imageUrl: string): Promise<void> {
  try {
    // Extract file path from public URL
    const urlParts = imageUrl.split('/storage/v1/object/public/files/');
    if (urlParts.length < 2) {
      throw new Error('Invalid image URL');
    }

    const filePath = urlParts[1];

    const { error } = await supabase.storage
      .from('files')
      .remove([filePath]);

    if (error) {
      console.error('Error deleting file:', error);
      throw new Error('Failed to delete image');
    }
  } catch (error) {
    console.error('Delete error:', error);
    throw new Error('Failed to delete product image');
  }
}

// Get all files for a shop
export async function getShopFiles(shopId: string): Promise<any[]> {
  try {
    const { data, error } = await supabase.storage
      .from('files')
      .list(`inventory/${shopId}`, {
        limit: 100,
        offset: 0,
        sortBy: { column: 'name', order: 'asc' }
      });

    if (error) {
      console.error('Error listing files:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('List files error:', error);
    return [];
  }
}