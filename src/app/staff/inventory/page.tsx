
"use client";
import { useState, useEffect } from 'react';
import Link from "next/link";
import { PlusCircle, File, ScanLine, Filter, FileText, Check, MoreHorizontal, Package } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getProducts } from "@/lib/data";
import type { Product } from "@/lib/types";
import { createClient } from '@/utils/supabase/client';
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import * as XLSX from 'xlsx';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';

function StockBadge({ stock }: { stock: number }) {
  if (stock === 0) {
    return <Badge variant="destructive">Out of Stock</Badge>;
  }
  if (stock < 10) {
    return <Badge variant="secondary" className="bg-yellow-400/80 text-black hover:bg-yellow-400/90">Low Stock</Badge>;
  }
  return <Badge variant="secondary" className="bg-green-500/80 text-white hover:bg-green-500/90">In Stock</Badge>;
}

export const dynamic = 'force-dynamic';

export default function StaffInventoryPage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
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

  return (
    <>
    <Sheet>
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
            <ScanLine className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Scan or search for products..." className="pl-10 h-12 text-lg" />
        </div>
        <Button size="lg" variant="outline" className="h-12 gap-1">
            <Filter className="h-4 w-4" />
            Filter
        </Button>
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button size="lg" variant="secondary" className="h-12 gap-1">
                    <FileText className="h-4 w-4" />
                    Actions
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem>
                    <Check className="mr-2 h-4 w-4" /> Mark Checked
                </DropdownMenuItem>
                <DropdownMenuItem disabled>
                    <File className="mr-2 h-4 w-4" /> Export CSV
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                 <DropdownMenuItem className="text-blue-600 focus:text-blue-700">
                    <PlusCircle className="mr-2 h-4 w-4" /> Request New Product
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Inventory List</CardTitle>
          <CardDescription>
            Check stock levels and product details.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden w-[100px] sm:table-cell">
                  Image
                </TableHead>
                <TableHead>Name</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Last Movement</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <SheetTrigger asChild key={product.id} onClick={() => setSelectedProduct(product)}>
                <TableRow className="cursor-pointer">
                  <TableCell className="hidden sm:table-cell">
                    {product.imageUrl ? (
                      <Image
                        alt={product.name}
                        className="aspect-square rounded-md object-cover"
                        height="64"
                        src={product.imageUrl}
                        width="64"
                      />
                    ) : (
                      <div className="w-16 h-16 bg-gray-200 rounded-md flex items-center justify-center">
                        <Package className="w-8 h-8 text-gray-400" />
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="font-medium">
                     {product.name}
                  </TableCell>
                   <TableCell className="font-mono text-xs">{product.sku}</TableCell>
                  <TableCell>
                    <StockBadge stock={product.stock} />
                  </TableCell>
                  <TableCell>
                    {product.stock} units
                  </TableCell>
                   <TableCell className="hidden md:table-cell text-muted-foreground text-xs">
                    Sale #1023<br/>20 min ago
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon">
                       <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
                 </SheetTrigger>
              ))}
            </TableBody>
          </Table>
        </CardContent>
        <CardFooter>
          <div className="text-xs text-muted-foreground">
            Showing <strong>1-{products.length}</strong> of <strong>{products.length}</strong> products
          </div>
        </CardFooter>
      </Card>

      {selectedProduct && (
        <SheetContent className="sm:max-w-lg p-0">
            <SheetHeader className="p-6">
                <SheetTitle className="text-2xl font-headline">{selectedProduct.name}</SheetTitle>
                <SheetDescription>
                    SKU: {selectedProduct.sku}
                </SheetDescription>
            </SheetHeader>
            <div className="flex flex-col gap-6 p-6">
                {selectedProduct.imageUrl ? (
                  <Image src={selectedProduct.imageUrl} alt={selectedProduct.name} width={500} height={300} className="rounded-lg border aspect-video object-cover" />
                ) : (
                  <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                    <Package className="w-16 h-16 text-gray-400" />
                  </div>
                )}
                
                <Card>
                    <CardHeader>
                        <CardTitle>Product Details</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">{selectedProduct.description}</p>
                        <Separator className="my-4"/>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <p className="font-medium text-muted-foreground">Category</p>
                                <p>{selectedProduct.category}</p>
                            </div>
                            <div>
                                <p className="font-medium text-muted-foreground">Selling Price</p>
                                <p className="font-semibold">${selectedProduct.price.toFixed(2)}</p>
                            </div>
                            <div>
                                <p className="font-medium text-muted-foreground">Default Discount</p>
                                <p className="text-gray-500">Not set</p>
                            </div>
                              <div>
                                <p className="font-medium text-muted-foreground">Cost Price</p>
                                <p className="text-gray-500 line-through">Hidden</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                
                 <Card>
                    <CardHeader>
                        <CardTitle>Stock Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between items-center">
                            <p className="font-medium">Current Stock:</p>
                            <p className="text-2xl font-bold">{selectedProduct.stock} units</p>
                        </div>
                        <StockBadge stock={selectedProduct.stock}/>
                         <Button>Adjust Stock</Button>
                         <Button variant="secondary">Notify Manager</Button>
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle>Stock History</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">No history available.</p>
                    </CardContent>
                </Card>

            </div>
        </SheetContent>
      )}

    </Sheet>
    </>
  );
}
