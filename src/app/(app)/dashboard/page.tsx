'use client';

export const dynamic = 'force-dynamic';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Boxes, ShoppingCart, Info, Package } from "lucide-react";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { LineChart, XAxis, YAxis, Line, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from "recharts";
import { getProducts, getSales, getUserProfile, getMonthlySalesChartData } from '@/lib/data';
import type { Product, Sale, UserProfile } from '@/lib/types';
import { createClient } from '@/utils/supabase/client';

const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
};

export default function DashboardPage() {
    const [user, setUser] = useState<any>(null);
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [products, setProducts] = useState<Product[]>([]);
    const [sales, setSales] = useState<Sale[]>([]);
    const [chartData, setChartData] = useState<{ date: string, sales: number }[]>([]);
    const [aiInsights, setAiInsights] = useState<any>(null);
    const [loading, setLoading] = useState(true);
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
                    const [productsData, salesData, monthlySalesData] = await Promise.all([
                        getProducts(profileData.shopId),
                        getSales(profileData.shopId),
                        getMonthlySalesChartData(profileData.shopId)
                    ]);
                    setProducts(productsData);
                    setSales(salesData);
                    setChartData(monthlySalesData);

                    // Fetch AI insights
                    try {
                        const response = await fetch('/api/inventory/monitor');
                        if (response.ok) {
                            const aiData = await response.json();
                            setAiInsights(aiData.data);
                        }
                    } catch (error) {
                        console.error('Failed to fetch AI insights:', error);
                    }
                }
            }
            setLoading(false);
        };

        fetchData();
    }, [supabase]);

    const totalStock = products.reduce((sum, product) => sum + product.stock, 0);
    const totalSalesValue = sales.reduce((sum, sale) => sum + sale.total, 0);
    const lowStockCount = products.filter(p => p.stock > 0 && p.stock <= 10).length;
    const outOfStockCount = products.filter(p => p.stock === 0).length;

    if (loading) {
        return <div>Loading...</div>; // Or a more sophisticated skeleton loader
    }

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
            <div className="mb-6">
                <h1 className="text-3xl font-bold font-headline">{profile?.fullName || 'Your Shop'}</h1>
                <p className="text-muted-foreground">Welcome back, {user?.email}!</p>
            </div>
            <motion.div 
                className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
                variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
                initial="hidden"
                animate="visible"
            >
                <motion.div variants={cardVariants}>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">KES {totalSalesValue.toLocaleString()}</div>
                        </CardContent>
                    </Card>
                </motion.div>
                <motion.div variants={cardVariants}>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Stock</CardTitle>
                            <Boxes className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{totalStock}</div>
                            <p className="text-xs text-muted-foreground">Across {products.length} products</p>
                        </CardContent>
                    </Card>
                </motion.div>
                <motion.div variants={cardVariants}>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Sales</CardTitle>
                            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">+{sales.length}</div>
                            <p className="text-xs text-muted-foreground">Total transactions</p>
                        </CardContent>
                    </Card>
                </motion.div>
                <motion.div variants={cardVariants}>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Low Stock</CardTitle>
                            <Info className="h-4 w-4 text-destructive" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-destructive">{lowStockCount}</div>
                            <p className="text-xs text-muted-foreground">{outOfStockCount} items out of stock</p>
                        </CardContent>
                    </Card>
                </motion.div>
            </motion.div>
            <div className="grid gap-4 mt-4 grid-cols-1 lg:grid-cols-7">
                <motion.div variants={cardVariants} initial="hidden" animate="visible" className="col-span-1 lg:col-span-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Sales Overview</CardTitle>
                        </CardHeader>
                        <CardContent className="pl-2">
                             <ResponsiveContainer width="100%" height={350}>
                                <LineChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="date" />
                                    <YAxis tickFormatter={(value) => `KES ${value / 1000}K`}/>
                                    <RechartsTooltip content={<ChartTooltipContent />} />
                                    <Line type="monotone" dataKey="sales" stroke="var(--color-primary)" strokeWidth={2} />
                                </LineChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </motion.div>
                 <motion.div variants={cardVariants} initial="hidden" animate="visible" className="col-span-1 lg:col-span-3">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                🤖 AI Insights
                                {aiInsights?.lowStockItems > 0 && (
                                    <Badge variant="destructive" className="text-xs">
                                        {aiInsights.lowStockItems} Low Stock
                                    </Badge>
                                )}
                            </CardTitle>
                            <CardDescription>Smart inventory recommendations</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {aiInsights ? (
                                <div className="space-y-3">
                                    <div className="text-sm">
                                        <strong>Status:</strong> {aiInsights.totalProducts} products monitored
                                    </div>
                                    {aiInsights.lowStockProducts?.length > 0 && (
                                        <div className="space-y-2">
                                            <div className="text-sm font-medium text-destructive">⚠️ Low Stock Alerts:</div>
                                            {aiInsights.lowStockProducts.slice(0, 3).map((product: any) => (
                                                <div key={product.id} className="text-xs bg-destructive/10 p-2 rounded">
                                                    <strong>{product.name}</strong>: {product.stock} units remaining
                                                </div>
                                            ))}
                                            {aiInsights.lowStockProducts.length > 3 && (
                                                <div className="text-xs text-muted-foreground">
                                                    +{aiInsights.lowStockProducts.length - 3} more items
                                                </div>
                                            )}
                                        </div>
                                    )}
                                    {aiInsights.aiAdvice && (
                                        <div className="text-xs bg-muted p-2 rounded">
                                            <strong>AI Recommendation:</strong><br />
                                            {aiInsights.aiAdvice.split('\n')[0]?.substring(0, 100)}...
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="text-sm text-muted-foreground">
                                    Loading AI insights...
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </motion.div>
                 <motion.div variants={cardVariants} initial="hidden" animate="visible" className="col-span-1 lg:col-span-3">
                    <Card>
                        <CardHeader>
                            <CardTitle>Recent Sales</CardTitle>
                            <CardDescription>You have made {sales.length} sales.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Total</TableHead>
                                        <TableHead>Date</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {sales.slice(0, 5).map(sale => (
                                        <TableRow key={sale.id}>
                                            <TableCell>KES {sale.total.toLocaleString()}</TableCell>
                                            <TableCell>{new Date(sale.createdAt).toLocaleDateString()}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </motion.div>
    );
}
