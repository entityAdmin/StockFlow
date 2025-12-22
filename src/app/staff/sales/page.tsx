
"use client";

import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Search,
  ScanLine,
  PlusCircle,
  MinusCircle,
  X,
  CreditCard,
  Package,
} from "lucide-react";
import { getProducts } from "@/lib/data";
import type { Product } from "@/lib/types";
import { createClient } from '@/utils/supabase/client';
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";

type CartItem = Product & {
  quantity: number;
};

export const dynamic = 'force-dynamic';

export default function StaffSalesPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const profile = await (await import('@/lib/data')).getUserProfile(user.id);
        if (profile?.shopId) {
          const productsData = await getProducts(profile.shopId);
          setProducts(productsData);
        } else {
          setProducts([]);
        }
      }
      setLoading(false);
    };

    fetchProducts();
  }, [supabase]);

  if (loading) {
    return <div>Loading...</div>;
  }

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.08; // Example tax rate
  const total = subtotal + tax;

  const handleUpdateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity < 1) {
        // Remove item if quantity is less than 1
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
            // Check against available stock
            if (existingItem.quantity < product.stock) {
                return prevItems.map(item => 
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            // Maybe show a toast notification for "Max stock reached"
            return prevItems;
        }
        if (product.stock > 0) {
            return [...prevItems, { ...product, quantity: 1 }];
        }
        // Maybe show a toast for "Out of stock"
        return prevItems;
    });
  }

  return (
    <div className="grid flex-1 items-start gap-8 lg:grid-cols-3">
      {/* Left Panel: Product Selection */}
      <div className="lg:col-span-2">
        <h1 className="text-3xl font-bold font-headline mb-6">Point of Sale</h1>
        <Card>
          <CardHeader>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input placeholder="Scan or search for products..." className="pl-10 h-12 text-lg" />
              <Button variant="ghost" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2">
                <ScanLine className="h-6 w-6" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px]">Image</TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead className="text-right">Price</TableHead>
                  <TableHead className="w-[100px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      {product.imageUrl ? (
                        <Image
                          src={product.imageUrl}
                          alt={product.name}
                          width={48}
                          height={48}
                          className="rounded-md object-cover"
                        />
                      ) : (
                        <div className="w-12 h-12 bg-gray-200 rounded-md flex items-center justify-center">
                          <Package className="w-6 h-6 text-gray-400" />
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell>
                        <Badge variant={product.stock > 10 ? "secondary" : "destructive"}>
                            {product.stock > 0 ? `${product.stock} units` : "Out of Stock"}
                        </Badge>
                    </TableCell>
                    <TableCell className="text-right">${product.price.toFixed(2)}</TableCell>
                    <TableCell className="text-right">
                        <Button size="sm" onClick={() => handleAddItem(product)} disabled={product.stock === 0}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add
                        </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Right Panel: Cart Summary */}
      <div className="sticky top-20">
        <Card className="bg-card/80 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Current Sale</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 max-h-[40vh] overflow-y-auto pr-4">
            {cartItems.length === 0 ? (
                <div className="text-center text-muted-foreground py-8">
                    <p>Your cart is empty.</p>
                    <p className="text-sm">Add products to get started.</p>
                </div>
            ) : (
                cartItems.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-[64px_1fr_auto] items-center gap-4"
              >
                {item.imageUrl ? (
                  <Image
                    alt={item.name}
                    className="rounded-md object-cover aspect-square"
                    height={64}
                    src={item.imageUrl}
                    width={64}
                  />
                ) : (
                  <div className="w-16 h-16 bg-gray-200 rounded-md flex items-center justify-center">
                    <Package className="w-8 h-8 text-gray-400" />
                  </div>
                )}
                <div className="grid gap-1">
                  <p className="font-semibold leading-tight">{item.name}</p>
                  <div className="flex items-center gap-2">
                    <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}>
                      <MinusCircle className="h-4 w-4" />
                    </Button>
                    <span className="font-bold w-4 text-center">{item.quantity}</span>
                    <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}>
                      <PlusCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="text-right flex flex-col items-end gap-1">
                  <p className="font-semibold text-lg">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                  <Button size="icon" variant="ghost" className="h-7 w-7 text-muted-foreground" onClick={() => handleRemoveItem(item.id)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )))}
          </CardContent>
          <CardFooter className="flex flex-col gap-4 pt-6">
            <Separator />
            <div className="w-full grid gap-2 text-base">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Tax (8%)</span>
                <span className="font-medium">${tax.toFixed(2)}</span>
              </div>
              <Separator className="my-2" />
              <div className="flex items-center justify-between font-bold text-xl">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            <Button className="w-full text-lg h-12 mt-2 bg-accent hover:bg-accent/90 text-accent-foreground">
              <CreditCard className="mr-2 h-5 w-5" /> Complete Sale
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
