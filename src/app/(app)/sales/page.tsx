'use client';

import { useEffect, useState } from 'react';
import Image from "next/image";
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, PlusCircle, MinusCircle, X, CreditCard } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getProducts, createSale } from '@/lib/data';
import type { Product } from '@/lib/types';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';

type CartItem = Product & {
    quantity: number;
};

export default function SalesPage() {
    const [user, setUser] = useState<any>(null);
    const [products, setProducts] = useState<Product[]>([]);
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const supabase = createClientComponentClient();

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                setUser(user);
                const productsData = await getProducts(user.id);
                setProducts(productsData);
            }
            setLoading(false);
        };

        fetchData();
    }, [supabase]);

    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    const handleUpdateQuantity = (productId: string, newQuantity: number) => {
        if (newQuantity < 1) {
            setCartItems(cartItems.filter(item => item.id !== productId));
            return;
        }
        setCartItems(cartItems.map(item =>
            item.id === productId ? { ...item, quantity: newQuantity } : item
        ));
    };

    const handleRemoveItem = (productId: string) => {
        setCartItems(cartItems.filter(item => item.id !== productId));
    };

    const handleAddItem = (product: Product) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.id === product.id);
            if (existingItem) {
                return prevItems.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevItems, { ...product, quantity: 1 }];
        });
    };
    
    const handleCreateSale = async () => {
        if (!user || cartItems.length === 0) return;
        
        const saleData = {
            total,
            paymentMethod: 'Card',
            userId: user.id,
            saleItems: cartItems.map(item => ({
                productId: item.id,
                quantity: item.quantity,
                price: item.price,
            })),
        };
        
        // This is a simplified version. In a real app, you would have a dedicated function for this.
        const { data, error } = await supabase.from('sales').insert([{ total, user_id: user.id, payment_method: 'Card' }]).select().single();
        if (error || !data) {
            console.error('Error creating sale:', error);
            return;
        }
        
        const saleItemsData = cartItems.map(item => ({
            sale_id: data.id,
            product_id: item.id,
            quantity: item.quantity,
            price: item.price,
        }));
        
        await supabase.from('sale_items').insert(saleItemsData);

        // Clear cart after sale
        setCartItems([]);
    };

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div className="grid flex-1 items-start gap-8 md:grid-cols-3">
            <div className="md:col-span-2">
                <h1 className="text-3xl font-bold font-headline mb-6">Point of Sale</h1>
                <Card>
                    <CardHeader>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input
                                placeholder="Search for products..."
                                className="pl-10 h-12 text-lg"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[80px] hidden sm:table-cell">Image</TableHead>
                                    <TableHead>Product</TableHead>
                                    <TableHead className="hidden sm:table-cell">Stock</TableHead>
                                    <TableHead className="text-right">Price</TableHead>
                                    <TableHead className="w-[100px]"></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredProducts.map((product) => (
                                    <TableRow key={product.id}>
                                        <TableCell className="hidden sm:table-cell">
                                            <Image src={product.imageUrl || 'https://picsum.photos/seed/placeholder/48/48'} alt={product.name} width={48} height={48} className="rounded-md object-cover" />
                                        </TableCell>
                                        <TableCell className="font-medium">{product.name}</TableCell>
                                        <TableCell className="hidden sm:table-cell">
                                            <Badge variant={product.stock > 10 ? "secondary" : "destructive"}>{product.stock} units</Badge>
                                        </TableCell>
                                        <TableCell className="text-right">KES {product.price.toLocaleString()}</TableCell>
                                        <TableCell className="text-right">
                                            <Button size="sm" onClick={() => handleAddItem(product)}><PlusCircle className="mr-2 h-4 w-4" /> Add</Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>

            <div className="sticky top-20">
                <Card className="bg-card/80 backdrop-blur-xl">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Current Sale</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-4 max-h-[40vh] md:max-h-[50vh] lg:max-h-[60vh] overflow-y-auto pr-4">
                        {cartItems.length === 0 ? (
                            <div className="text-center text-muted-foreground py-8"><p>Your cart is empty.</p></div>
                        ) : (
                            cartItems.map((item) => (
                                <motion.div key={item.id} layout className="grid grid-cols-[48px_1fr_auto] sm:grid-cols-[64px_1fr_auto] items-center gap-4">
                                    <Image alt={item.name} className="rounded-md object-cover aspect-square" height={64} src={item.imageUrl || 'https://picsum.photos/seed/placeholder/64/64'} width={64} />
                                    <div className="grid gap-1">
                                        <p className="font-semibold leading-tight">{item.name}</p>
                                        <div className="flex items-center gap-2">
                                            <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}><MinusCircle className="h-4 w-4" /></Button>
                                            <span className="font-bold w-4 text-center">{item.quantity}</span>
                                            <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}><PlusCircle className="h-4 w-4" /></Button>
                                        </div>
                                    </div>
                                    <div className="text-right flex flex-col items-end gap-1">
                                        <p className="font-semibold sm:text-lg">KES {(item.price * item.quantity).toLocaleString()}</p>
                                        <Button size="icon" variant="ghost" className="h-7 w-7 text-muted-foreground" onClick={() => handleRemoveItem(item.id)}><X className="h-4 w-4" /></Button>
                                    </div>
                                </motion.div>
                            ))
                        )}
                    </CardContent>
                    <CardFooter className="flex flex-col gap-4 pt-6">
                        <Separator />
                        <div className="w-full grid gap-2 text-base">
                            <div className="flex items-center justify-between"><span className="text-muted-foreground">Subtotal</span><span className="font-medium">KES {subtotal.toLocaleString()}</span></div>
                            <div className="flex items-center justify-between"><span className="text-muted-foreground">Tax (8%)</span><span className="font-medium">KES {tax.toLocaleString()}</span></div>
                            <Separator className="my-2" />
                            <div className="flex items-center justify-between font-bold text-xl"><span>Total</span><span>KES {total.toLocaleString()}</span></div>
                        </div>
                        <Button className="w-full text-lg h-12 mt-2" onClick={handleCreateSale} disabled={cartItems.length === 0}>
                            <CreditCard className="mr-2 h-5 w-5" /> Proceed to Payment
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
