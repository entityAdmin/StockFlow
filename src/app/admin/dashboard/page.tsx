'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, LifeBuoy, AlertTriangle, Radio, Mail, Bell, Server, Database, ShoppingCart, DollarSign, Package } from "lucide-react";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { LineChart, XAxis, YAxis, Line, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from "recharts";
import { getProducts, getSales, getUserProfile, getMonthlySalesChartData } from '@/lib/data';
import { Product, Sale, UserProfile } from '@/lib/types';
import { createClient } from '@/utils/supabase/client';


const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
};

export const dynamic = 'force-dynamic';

export default function AdminDashboardPage() {
    const [user, setUser] = useState<any>(null);
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [products, setProducts] = useState<Product[]>([]);
    const [sales, setSales] = useState<Sale[]>([]);
    const [chartData, setChartData] = useState<{ date: string, sales: number }[]>([]);
    const [loading, setLoading] = useState(true);
    const supabase = createClient();


    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                setUser(user);
                const [profileData, productsData, salesData] = await Promise.all([
                    getUserProfile(user.id),
                    (await import('@/lib/data')).getAllProducts(),
                    (await import('@/lib/data')).getAllSales()
                ]);
                setProfile(profileData);
                setProducts(productsData);
                setSales(salesData);
                // build chart data from all sales
                const monthly = await (await import('@/lib/data')).getMonthlySalesChartData(profileData?.shopId || '');
                setChartData(monthly);
            }
            setLoading(false);
        };

        fetchData();
    }, [supabase]);

    const totalSales = sales.reduce((acc, sale) => acc + sale.total, 0);
    const totalProducts = products.length;
    const totalStock = products.reduce((acc, product) => acc + product.stock, 0);

    if (loading) {
        return <div>Loading...</div>; // Or a more sophisticated skeleton loader
    }

    return (
        <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-6"
        >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>
                <div className="flex items-center gap-2 text-sm flex-wrap">
                    <Badge variant="secondary" className="bg-green-500/80 text-white">
                        <Radio className="mr-1 h-3 w-3 animate-pulse"/>
                        System Operational
                    </Badge>
                </div>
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
                            <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">KES {totalSales.toLocaleString()}</div>
                            <p className="text-xs text-muted-foreground">{sales.length} transactions</p>
                        </CardContent>
                    </Card>
                </motion.div>
                 <motion.div variants={cardVariants}>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
                            <Package className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{totalProducts}</div>
                            <p className="text-xs text-muted-foreground">Total items in stock: {totalStock}</p>
                        </CardContent>
                    </Card>
                </motion.div>
                <motion.div variants={cardVariants}>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Active Clients</CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">1</div>
                            <p className="text-xs text-muted-foreground">Currently active</p>
                        </CardContent>
                    </Card>
                </motion.div>
                <motion.div variants={cardVariants}>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">System Health</CardTitle>
                            <Server className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">Good</div>
                            <div className="flex gap-2 text-xs text-muted-foreground">
                                <span className="flex items-center gap-1"><Radio className="h-3 w-3 text-green-500"/> API</span>
                                <span className="flex items-center gap-1"><Database className="h-3 w-3 text-green-500"/> DB</span>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </motion.div>

            <motion.div 
                className="grid gap-4 grid-cols-1 lg:grid-cols-7"
                variants={cardVariants}
                initial="hidden"
                animate="visible"
            >
                <Card className="col-span-1 lg:col-span-4">
                    <CardHeader>
                        <CardTitle className="font-headline">Monthly Sales</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="date" />
                                <YAxis />
                                <RechartsTooltip content={<ChartTooltipContent />} />
                                <Line type="monotone" dataKey="sales" stroke="var(--color-primary)" strokeWidth={2} />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
                <Card className="col-span-1 lg:col-span-3">
                    <CardHeader>
                        <CardTitle className="font-headline">Recent Sales</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Product</TableHead>
                                    <TableHead>Total</TableHead>
                                    <TableHead>Date</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {sales.slice(0, 5).map(sale => (
                                    <TableRow key={sale.id}>
                                        <TableCell>{sale.saleItems.map(item => item.productId).join(', ')}</TableCell>
                                        <TableCell>KES {sale.total.toLocaleString()}</TableCell>
                                        <TableCell>{new Date(sale.createdAt).toLocaleDateString()}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </motion.div>
        </motion.div>
    );
}
