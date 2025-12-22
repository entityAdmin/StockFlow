'use client';

export const dynamic = 'force-dynamic';

import { useEffect, useState } from 'react';
import Link from "next/link";
import { motion } from 'framer-motion';
import { PlusCircle, File, Search } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getProducts, createProduct, updateProduct, deleteProduct, getUserProfile } from '@/lib/data';
import type { Product, UserProfile } from '@/lib/types';
import { createClient } from '@/utils/supabase/client';
import Image from "next/image";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import * as XLSX from 'xlsx';

function StockBadge({ stock }: { stock: number }) {
    if (stock === 0) {
        return <Badge variant="destructive">Out of Stock</Badge>;
    }
    if (stock < 10) {
        return <Badge variant="secondary" className="bg-yellow-400/80 text-black">Low Stock</Badge>;
    }
    return <Badge variant="secondary" className="bg-green-500/80 text-white">In Stock</Badge>;
}

export default function InventoryPage() {
    const [user, setUser] = useState<any>(null);
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [newProduct, setNewProduct] = useState({ name: '', sku: '', price: 0, stock: 0, category: '', description: '' });
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [uploadingImage, setUploadingImage] = useState(false);
    const supabase = createClient();

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                setUser(user);
                const profileData = await getUserProfile(user.id);
                setProfile(profileData);

                if (profileData?.shopId) {
                    const productsData = await getProducts(profileData.shopId);
                    setProducts(productsData);
                }
            }
            setLoading(false);
        };

        fetchData();
    }, [supabase]);

    const handleCreateProduct = async () => {
        if (!profile?.shopId) return;

        let imageUrl = null;
        if (selectedImage) {
            setUploadingImage(true);
            try {
                const formData = new FormData();
                formData.append('file', selectedImage);
                formData.append('productName', newProduct.name);

                const response = await fetch('/api/upload', {
                    method: 'POST',
                    body: formData,
                });

                const data = await response.json();
                if (response.ok) {
                    imageUrl = data.imageUrl;
                } else {
                    console.error('Upload failed:', data.error);
                }
            } catch (error) {
                console.error('Upload error:', error);
            } finally {
                setUploadingImage(false);
            }
        }

        const createdProduct = await createProduct({
            ...newProduct,
            shopId: profile.shopId,
            userId: user.id,
            imageUrl
        });
        setProducts([...products, createdProduct]);
        setNewProduct({ name: '', sku: '', price: 0, stock: 0, category: '', description: '' });
        setSelectedImage(null);
    };

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleExport = () => {
        const worksheet = XLSX.utils.json_to_sheet(filteredProducts);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Products");
        const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
        const data = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8' });
        const url = window.URL.createObjectURL(data);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'products.xlsx');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
            <div className="flex items-center mb-4 gap-2 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-bold font-headline flex-1">Inventory</h1>
                <div className="flex items-center gap-2">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search products..."
                            className="pl-8 sm:w-[300px]"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <Button size="sm" variant="outline" className="h-9 gap-1" onClick={handleExport}>
                        <File className="h-3.5 w-3.5" />
                        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">Export</span>
                    </Button>
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button size="sm" className="h-9 gap-1">
                                <PlusCircle className="h-3.5 w-3.5" />
                                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">Add Product</span>
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                                <DialogTitle>Add New Product</DialogTitle>
                                <DialogDescription>Fill in the details below to add a new product.</DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="product-name" className="text-right">Name</Label>
                                    <Input id="product-name" placeholder="e.g. Wireless Keyboard" className="col-span-3" onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} />
                                </div>
                                 <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="sku" className="text-right">SKU</Label>
                                    <Input id="sku" placeholder="e.g. SKU-001" className="col-span-3" onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })} />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="price" className="text-right">Price</Label>
                                    <Input id="price" type="number" placeholder="e.g. 99.99" className="col-span-3" onChange={(e) => setNewProduct({ ...newProduct, price: parseFloat(e.target.value) })} />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="stock" className="text-right">Stock</Label>
                                    <Input id="stock" type="number" placeholder="e.g. 100" className="col-span-3" onChange={(e) => setNewProduct({ ...newProduct, stock: parseInt(e.target.value) })} />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="category" className="text-right">Category</Label>
                                    <Input id="category" placeholder="e.g. Electronics" className="col-span-3" onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })} />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="description" className="text-right">Description</Label>
                                    <Textarea id="description" placeholder="Product description..." className="col-span-3" onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="image" className="text-right">Image</Label>
                                    <div className="col-span-3">
                                        <Input
                                            id="image"
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => setSelectedImage(e.target.files?.[0] || null)}
                                            className="cursor-pointer"
                                        />
                                        {selectedImage && (
                                            <p className="text-sm text-muted-foreground mt-1">
                                                Selected: {selectedImage.name}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <DialogFooter>
                                <DialogClose asChild>
                                    <Button variant="outline">Cancel</Button>
                                </DialogClose>
                                <Button type="submit" onClick={handleCreateProduct} disabled={uploadingImage}>
                                    {uploadingImage ? 'Uploading...' : 'Save Product'}
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Products</CardTitle>
                    <CardDescription>Manage your products and view their inventory status.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="hidden w-[100px] sm:table-cell">
                                    <span className="sr-only">Image</span>
                                </TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="hidden md:table-cell">Price</TableHead>
                                <TableHead className="hidden md:table-cell">Stock</TableHead>
                                <TableHead><span className="sr-only">Actions</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredProducts.map((product) => (
                                <TableRow key={product.id}>
                                    <TableCell className="hidden sm:table-cell">
                                        <Image alt={product.name} className="aspect-square rounded-md object-cover" height="64" src={product.imageUrl || 'https://picsum.photos/seed/placeholder/64/64'} width="64" />
                                    </TableCell>
                                    <TableCell className="font-medium">
                                        <Link href={`/inventory/${product.id}`} className="hover:underline">{product.name}</Link>
                                    </TableCell>
                                    <TableCell><StockBadge stock={product.stock} /></TableCell>
                                    <TableCell className="hidden md:table-cell">KES {product.price.toLocaleString()}</TableCell>
                                    <TableCell className="hidden md:table-cell">{product.stock}</TableCell>
                                    <TableCell className="text-right">
                                        <Button asChild variant="ghost" size="sm"><Link href={`/inventory/${product.id}`}>View</Link></Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
                <CardFooter>
                    <div className="text-xs text-muted-foreground">Showing <strong>1-{filteredProducts.length}</strong> of <strong>{products.length}</strong> products</div>
                </CardFooter>
            </Card>
        </motion.div>
    );
}
