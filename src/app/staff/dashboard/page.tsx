'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DollarSign, Package, AlertTriangle, ScanLine, PlusCircle, CheckCircle, Info } from "lucide-react";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { LineChart, XAxis, YAxis, Line, CartesianGrid, PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import Link from "next/link";
import { getProducts, getSales, getUserProfile } from '@/lib/data';
import type { Product, Sale, UserProfile } from '@/lib/types';
import { createClient } from '@/utils/supabase/client';

const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
};

export const dynamic = 'force-dynamic';

export default function StaffDashboardPage() {
    const [user, setUser] = useState<any>(null);
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [products, setProducts] = useState<Product[]>([]);
    const [sales, setSales] = useState<Sale[]>([]);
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
                    const [productsData, salesData] = await Promise.all([
                        getProducts(profileData.shopId),
                        getSales(profileData.shopId)
                    ]);
                    setProducts(productsData);
                    setSales(salesData);
                } else {
                    setProducts([]);
                    setSales([]);
                }
            }
            setLoading(false);
        };

        fetchData();
    }, [supabase]);

    const todaySales = sales.filter(sale => new Date(sale.createdAt).toDateString() === new Date().toDateString());
    const todaySalesValue = todaySales.reduce((sum, sale) => sum + sale.total, 0);
    const itemsSoldToday = todaySales.reduce((sum, sale) => sum + sale.saleItems.length, 0);
    const lowStockCount = products.filter(p => p.stock > 0 && p.stock <= 10).length;
    const outOfStockCount = products.filter(p => p.stock === 0).length;

    const stockStatusData = [
        { name: 'In Stock', value: products.length - lowStockCount - outOfStockCount, fill: 'hsl(var(--chart-1))'},
        { name: 'Low Stock', value: lowStockCount, fill: 'hsl(var(--chart-2))'},
        { name: 'Out of Stock', value: outOfStockCount, fill: 'hsl(var(--destructive))'},
    ]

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
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Welcome, {profile?.fullName || user?.email}</h1>
                    <p className="text-muted-foreground">Here is your operational home base for today.</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="gap-1" asChild>
                        <Link href="/staff/inventory"><ScanLine className="h-4 w-4" /> Scan Product</Link>
                    </Button>
                    <Button size="sm" className="gap-1" asChild>
                        <Link href="/staff/sales"><PlusCircle className="h-4 w-4" /> New Sale</Link>
                    </Button>
                </div>
            </div>
            {lowStockCount > 0 && 
                <Badge variant="destructive" className="justify-start w-fit">
                    <AlertTriangle className="mr-2 h-4 w-4" /> {lowStockCount} items need restocking
                </Badge>
            }
            <motion.div 
                className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
                variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
                initial="hidden"
                animate="visible"
            >
                <motion.div variants={cardVariants}>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Today's Sales</CardTitle>
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">KES {todaySalesValue.toLocaleString()}</div>
                        </CardContent>
                    </Card>
                </motion.div>
                <motion.div variants={cardVariants}>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Items Sold</CardTitle>
                            <Package className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{itemsSoldToday}</div>
                            <p className="text-xs text-muted-foreground">in {todaySales.length} transactions</p>
                        </CardContent>
                    </Card>
                </motion.div>
                <motion.div variants={cardVariants}>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Low Stock Alerts</CardTitle>
                            <AlertTriangle className="h-4 w-4 text-destructive" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-destructive">{lowStockCount}</div>
                            <p className="text-xs text-muted-foreground">{outOfStockCount} out of stock</p>
                        </CardContent>
                    </Card>
                </motion.div>
                <motion.div variants={cardVariants}>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Pending Tasks</CardTitle>
                            <CheckCircle className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">0</div>
                            <p className="text-xs text-muted-foreground">No pending tasks</p>
                        </CardContent>
                    </Card>
                </motion.div>
            </motion.div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                 <motion.div variants={cardVariants} initial="hidden" animate="visible" className="col-span-4 lg:col-span-5">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Recent Activity</CardTitle>
                            <CardDescription>Recent sales and stock alerts.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableBody>
                                    {sales.slice(0, 4).map((sale) => (
                                        <TableRow key={sale.id} className="hover:bg-muted/50 cursor-pointer">
                                            <TableCell className="w-10">
                                                <CheckCircle className={`h-5 w-5 text-green-500`} />
                                            </TableCell>
                                            <TableCell className="font-medium">Processed Sale</TableCell>
                                            <TableCell className="text-muted-foreground">KES {sale.total.toLocaleString()}</TableCell>
                                            <TableCell className="text-right text-muted-foreground text-xs">{new Date(sale.createdAt).toLocaleTimeString()}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </motion.div>
                <motion.div variants={cardVariants} initial="hidden" animate="visible" className="col-span-4 lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Stock Status</CardTitle>
                            <CardDescription className="text-xs">Your assigned area</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ResponsiveContainer width="100%" height={150}>
                                <PieChart>
                                    <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                                    <Pie data={stockStatusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={60} innerRadius={40}>
                                        {stockStatusData.map((entry) => (
                                            <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </motion.div>
    );
}
