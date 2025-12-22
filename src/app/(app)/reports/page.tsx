
"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  BarChart,
  LineChart,
  PieChart,
  XAxis,
  YAxis,
  Bar,
  Line,
  Pie,
  Cell,
  CartesianGrid,
} from "@/components/ui/chart";
import { ChartConfig } from "@/components/ui/chart";
import { getProducts, getSales, getMonthlySalesChartData, getUserProfile } from "@/lib/data";
import type { Product, Sale, UserProfile } from "@/lib/types";
import { createClient } from '@/utils/supabase/client';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Info, Package, DollarSign } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";
import { Tooltip as RechartsTooltip } from 'recharts';

const salesChartConfig = {
  sales: {
    label: "Sales",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

const stockDistributionConfig = {
  furniture: { label: "Furniture", color: "hsl(var(--chart-1))" },
  electronics: { label: "Electronics", color: "hsl(var(--chart-2))" },
  lighting: { label: "Lighting", color: "hsl(var(--chart-3))" },
  kitchenware: { label: "Kitchenware", color: "hsl(var(--chart-4))" },
} satisfies ChartConfig;

const paymentTypeConfig = {
    card: { label: "Card", color: "hsl(var(--chart-1))" },
    cash: { label: "Cash", color: "hsl(var(--chart-2))" },
    mobile: { label: "Mobile", color: "hsl(var(--chart-3))" },
} satisfies ChartConfig;

const staffPerformanceData = [
    { name: 'Alice', sales: 4500 },
    { name: 'Bob', sales: 3200 },
    { name: 'Charlie', sales: 5100 },
    { name: 'David', sales: 2800 },
]

const staffPerformanceConfig = {
    sales: { label: "Sales", color: "hsl(var(--primary))" }
} satisfies ChartConfig;

export const dynamic = 'force-dynamic';

export default function ReportsPage() {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [salesDataForChart, setSalesDataForChart] = useState<{ date: string, sales: number }[]>([]);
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
          const [productsData, salesData, chartData] = await Promise.all([
            getProducts(profileData.shopId),
            getSales(profileData.shopId),
            getMonthlySalesChartData(profileData.shopId)
          ]);
          setProducts(productsData);
          setSales(salesData);
          setSalesDataForChart(chartData);
        }
      }
      setLoading(false);
    };

    fetchData();
  }, [supabase]);

  if (loading) {
    return <div>Loading...</div>;
  }

  const totalStock = products.reduce((sum, product) => sum + product.stock, 0);

  const stockDistributionData = [
    { name: 'Furniture', value: products.filter(p => p.category === 'Furniture').reduce((s, p) => s + p.stock, 0), fill: 'var(--color-furniture)' },
    { name: 'Electronics', value: products.filter(p => p.category === 'Electronics').reduce((s, p) => s + p.stock, 0), fill: 'var(--color-electronics)' },
    { name: 'Lighting', value: products.filter(p => p.category === 'Lighting').reduce((s, p) => s + p.stock, 0), fill: 'var(--color-lighting)' },
    { name: 'Kitchenware', value: products.filter(p => p.category === 'Kitchenware').reduce((s, p) => s + p.stock, 0), fill: 'var(--color-kitchenware)' },
  ].filter(d => d.value > 0);

  const lowStockCount = products.filter(p => p.stock > 0 && p.stock <= 10).length;
  const outOfStockCount = products.filter(p => p.stock === 0).length;
  const inStockCount = products.length - lowStockCount - outOfStockCount;

  const inventoryHealthData = [
    { status: 'In Stock', value: inStockCount, fill: 'hsl(var(--chart-1))' },
    { status: 'Low Stock', value: lowStockCount, fill: 'hsl(var(--chart-2))' },
    { status: 'Out of Stock', value: outOfStockCount, fill: 'hsl(var(--destructive))' },
  ]

  const paymentTypeData = [
    { name: 'Card', value: sales.filter(s => s.paymentMethod === 'Card').length, fill: 'var(--color-card)' },
    { name: 'Cash', value: sales.filter(s => s.paymentMethod === 'Cash').length, fill: 'var(--color-cash)' },
    { name: 'Mobile', value: sales.filter(s => s.paymentMethod === 'Mobile').length, fill: 'var(--color-mobile)' },
  ].filter(d => d.value > 0);

  return (
    <div className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <h1 className="text-3xl font-bold font-headline">Reports & Analytics</h1>
            <Select defaultValue="last-30-days">
                <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Select period" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="last-7-days">Last 7 days</SelectItem>
                    <SelectItem value="last-30-days">Last 30 days</SelectItem>
                    <SelectItem value="last-3-months">Last 3 months</SelectItem>
                    <SelectItem value="last-12-months">Last 12 months</SelectItem>
                </SelectContent>
            </Select>
        </div>
        
       <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-7">
        {/* a) Sales Performance Graph */}
        <Card className="col-span-1 md:col-span-2 lg:col-span-4">
          <CardHeader>
            <CardTitle className="font-headline">Sales Performance</CardTitle>
            <CardDescription>
                <div className="flex items-center gap-2">
                    <Info className="h-4 w-4 text-accent" />
                    <span>Sales are up 12% compared to last week. Your highest revenue day was Thursday.</span>
                </div>
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <ChartContainer config={salesChartConfig} className="h-[300px] w-full">
              <LineChart accessibilityLayer data={salesDataForChart} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => `$${value/1000}k`} />
                <ChartTooltip
                  cursor={true}
                  content={<ChartTooltipContent />}
                />
                <defs>
                    <linearGradient id="fillSales" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-sales)" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="var(--color-sales)" stopOpacity={0.1}/>
                    </linearGradient>
                </defs>
                <Line type="monotone" dataKey="sales" stroke="var(--color-sales)" strokeWidth={2} dot={{r: 4, strokeWidth: 2, fill: "var(--background)"}} fillOpacity={1} fill="url(#fillSales)" />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* b) Stock Distribution Pie Chart */}
        <Card className="col-span-1 md:col-span-2 lg:col-span-3">
          <CardHeader>
            <CardTitle className="font-headline">Stock Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="category" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="category">By Category</TabsTrigger>
                    <TabsTrigger value="supplier" disabled>By Supplier</TabsTrigger>
                    <TabsTrigger value="warehouse" disabled>By Warehouse</TabsTrigger>
                </TabsList>
                <TabsContent value="category">
                    <ChartContainer config={stockDistributionConfig} className="mx-auto aspect-square h-[250px]">
                        <PieChart>
                             <RechartsTooltip content={<ChartTooltipContent nameKey="name" hideLabel />} />
                             <Pie data={stockDistributionData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} strokeWidth={2}>
                                {stockDistributionData.map((entry) => (
                                    <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                                ))}
                            </Pie>
                            <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="fill-foreground text-center">
                                <tspan x="50%" dy="-0.5em" className="text-2xl font-bold">{totalStock}</tspan>
                                <tspan x="50%" dy="1.2em" className="text-sm text-muted-foreground">Total Units</tspan>
                            </text>
                        </PieChart>
                    </ChartContainer>
                </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* c) Sales by Payment Type */}
        <Card className="col-span-1">
            <CardHeader>
                <CardTitle className="font-headline">Sales by Payment</CardTitle>
                 <CardDescription className="flex items-center gap-2 text-xs">
                    <Info className="h-3 w-3 text-accent" />
                    M-PESA accounted for 67% of sales this week.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={paymentTypeConfig} className="mx-auto aspect-square h-[150px]">
                    <PieChart>
                        <RechartsTooltip content={<ChartTooltipContent hideLabel />} />
                        <Pie data={paymentTypeData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={60} innerRadius={40}>
                             {paymentTypeData.map((entry) => (
                                <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                            ))}
                        </Pie>
                    </PieChart>
                </ChartContainer>
            </CardContent>
        </Card>

        {/* d) Inventory Health Status */}
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle className="font-headline">Inventory Health</CardTitle>
            <CardDescription className="text-destructive text-xs">{lowStockCount} items need restocking soon.</CardDescription>
          </CardHeader>
          <CardContent>
             <ChartContainer config={{}} className="mx-auto aspect-square h-[150px]">
                <PieChart>
                    <RechartsTooltip content={<ChartTooltipContent hideLabel />} />
                    <Pie
                        data={inventoryHealthData}
                        dataKey="value"
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={60}
                        startAngle={90}
                        endAngle={-270}
                    >
                         {inventoryHealthData.map((entry) => (
                            <Cell key={`cell-${entry.status}`} fill={entry.fill} stroke={entry.fill} />
                        ))}
                    </Pie>
                </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>

         {/* e) Top Products Leaderboard */}
        <Card className="col-span-1 md:col-span-2 lg:col-span-3">
          <CardHeader>
            <CardTitle className="font-headline">Top Products</CardTitle>
            <CardDescription>Your best-selling items this month.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Product</TableHead>
                        <TableHead className="text-right">Revenue</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {products.slice(0,4).map((p, i) => (
                        <TableRow key={p.id}>
                            <TableCell className="flex items-center gap-4">
                                {p.imageUrl ? (
                                  <Image src={p.imageUrl} alt={p.name} width={40} height={40} className="rounded-md object-cover" />
                                ) : (
                                  <div className="w-10 h-10 bg-gray-200 rounded-md flex items-center justify-center">
                                    <Package className="w-6 h-6 text-gray-400" />
                                  </div>
                                )}
                                <span className="font-medium">{p.name}</span>
                            </TableCell>
                            <TableCell className="text-right">${(p.price * (20 - i*2)).toFixed(2)}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
          </CardContent>
        </Card>
        
        {/* f) Staff Performance Tracker */}
        <Card className="col-span-1 md:col-span-2 lg:col-span-2">
            <CardHeader>
                <CardTitle className="font-headline">Staff Performance</CardTitle>
                <CardDescription>Sales processed by staff members this week.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={staffPerformanceConfig} className="h-[200px] w-full">
                    <BarChart accessibilityLayer data={staffPerformanceData} layout="vertical" margin={{left: -10}}>
                        <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} tickMargin={8} width={60} />
                        <XAxis type="number" hide />
                        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                        <Bar dataKey="sales" fill="var(--color-sales)" radius={4} />
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
