
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { getProductById } from "@/lib/data";
import type { Product } from "@/lib/types";
import { createClient } from '@/utils/supabase/client';
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { generateProductDescription } from "@/ai/flows/generate-product-description";
import { suggestReorderQuantity } from "@/ai/flows/suggest-reorder-quantity";
import { Sparkles, Bot, Package, DollarSign } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

function AiDescription({ productName }: { productName: string }) {
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function generate() {
      setLoading(true);
      const result = await generateProductDescription({ productName });
      setDescription(result.productDescription);
      setLoading(false);
    }
    generate();
  }, [productName]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Sparkles className="text-accent" /> AI Generated Description
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
           <div className="space-y-2">
             <Skeleton className="h-4 w-full" />
             <Skeleton className="h-4 w-full" />
             <Skeleton className="h-4 w-3/4" />
           </div>
        ) : (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </CardContent>
    </Card>
  );
}

function AiReorderSuggestion({ product }: { product: Product }) {
  const [suggestion, setSuggestion] = useState<{ reorderQuantity: number; reasoning: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function generate() {
      setLoading(true);
      const result = await suggestReorderQuantity({
        currentStock: product.stock,
        averageDailySales: 0.5, // Mock data
        leadTimeDays: 14, // Mock data
      });
      setSuggestion(result);
      setLoading(false);
    }
    generate();
  }, [product]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Bot className="text-accent" /> AI Reorder Suggestion
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-4">
             <Skeleton className="h-8 w-1/2" />
             <Skeleton className="h-4 w-full" />
             <Skeleton className="h-4 w-5/6" />
           </div>
        ) : suggestion && (
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Suggested Quantity</p>
              <p className="text-2xl font-bold">{suggestion.reorderQuantity} units</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Reasoning</p>
              <p className="text-sm">{suggestion.reasoning}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}


export const dynamic = 'force-dynamic';

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [slug, setSlug] = useState<string>("");
  const supabase = createClient();

  useEffect(() => {
    const fetchProduct = async () => {
      const resolvedParams = await params;
      setSlug(resolvedParams.slug);
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const productData = await getProductById(resolvedParams.slug);
        setProduct(productData);
      }
      setLoading(false);
    };

    fetchProduct();
  }, [params, supabase]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!product) {
    notFound();
  }

  const stockProgress = (product.stock / 100) * 100;

  return (
    <div className="grid gap-6">
      <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline">{product.name}</h1>
          <p className="text-muted-foreground">{product.category}</p>
        </div>
        <Badge variant={product.stock > 10 ? "secondary" : "destructive"}>
            {product.stock > 10 ? "In Stock" : (product.stock > 0 ? "Low Stock" : "Out of Stock")}
        </Badge>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2 grid gap-6">
          <Card>
            <CardContent className="p-4 sm:p-6">
              {product.imageUrl ? (
                <Image
                  alt={product.name}
                  className="aspect-video w-full rounded-md object-cover"
                  height="400"
                  src={product.imageUrl}
                  width="600"
                />
              ) : (
                <div className="w-full h-64 bg-gray-200 rounded-md flex items-center justify-center">
                  <Package className="w-16 h-16 text-gray-400" />
                </div>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Product Details</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{product.description}</p>
            </CardContent>
          </Card>
          <AiDescription productName={product.name} />
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Inventory Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Package className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm">Stock Level</span>
                </div>
                <span className="font-semibold">{product.stock} units</span>
              </div>
              <Progress value={stockProgress} aria-label={`${stockProgress}% in stock`} />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm">Price</span>
                </div>
                <span className="font-semibold">${product.price.toFixed(2)}</span>
              </div>
              <p className="text-xs text-muted-foreground">SKU: {product.sku}</p>
            </CardContent>
          </Card>

          <AiReorderSuggestion product={product} />

          <Card>
             <CardHeader>
                <CardTitle className="font-headline">Actions</CardTitle>
             </CardHeader>
             <CardContent className="flex flex-col gap-2">
                <Button>Edit Product</Button>
                <Button variant="outline">View Sales History</Button>
                <Button variant="destructive">Delete Product</Button>
             </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
