
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { products, sales, salesDataForChart } from "@/lib/data";
import { DollarSign, Boxes, ShoppingCart, Users, TrendingUp, Info } from "lucide-react";
import { ChartContainer, ChartTooltip, ChartTooltipContent, BarChart, LineChart, PieChart, XAxis, YAxis, Bar, Line, Pie, Cell, CartesianGrid } from "@/components/ui/chart";
import { ChartConfig } from "@/components/ui/chart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";
import { Tooltip as RechartsTooltip } from 'recharts';

const totalStock = products.reduce((sum, product) => sum + product.stock, 0);
const totalSalesValue = sales.reduce((sum, sale) => sum + sale.total, 0);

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

const stockDistributionData = [
    { name: 'Furniture', value: products.filter(p => p.category === 'Furniture').reduce((s, p) => s + p.stock, 0), fill: 'var(--color-furniture)' },
    { name: 'Electronics', value: products.filter(p => p.category === 'Electronics').reduce((s, p) => s + p.stock, 0), fill: 'var(--color-electronics)' },
    { name: 'Lighting', value: products.filter(p => p.category === 'Lighting').reduce((s, p) => s + p.stock, 0), fill: 'var(--color-lighting)' },
    { name: 'Kitchenware', value: products.filter(p => p.category === 'Kitchenware').reduce((s, p) => s + p.stock, 0), fill: 'var(--color-kitchenware)' },
].filter(d => d.value > 0);

const paymentTypeConfig = {
    card: { label: "Card", color: "hsl(var(--chart-1))" },
    cash: { label: "Cash", color: "hsl(var(--chart-2))" },
    mobile: { label: "Mobile", color: "hsl(var(--chart-3))" },
} satisfies ChartConfig;

const paymentTypeData = [
    { name: 'Card', value: 1, fill: 'var(--color-card)' },
    { name: 'Cash', value: 1, fill: 'var(--color-cash)' },
    { name: 'Mobile', value: 1, fill: 'var(--color-mobile)' },
];

const lowStockCount = products.filter(p => p.stock > 0 && p.stock <= 10).length;
const outOfStockCount = products.filter(p => p.stock === 0).length;
const inStockCount = products.length - lowStockCount - outOfStockCount;

const inventoryHealthData = [
  { status: 'In Stock', value: inStockCount, fill: 'hsl(var(--chart-1))' },
  { status: 'Low Stock', value: lowStockCount, fill: 'hsl(var(--chart-2))' },
  { status: 'Out of Stock', value: outOfStockCount, fill: 'hsl(var(--destructive))' },
]

const staffPerformanceData = [
    { name: 'Alice', sales: 4500 },
    { name: 'Bob', sales: 3200 },
    { name: 'Charlie', sales: 5100 },
    { name: 'David', sales: 2800 },
]

const staffPerformanceConfig = {
    sales: { label: "Sales", color: "hsl(var(--primary))" }
} satisfies ChartConfig;


export default function DashboardPage() {
  return (
    <>
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-headline">The Corner Shop</h1>
        <p className="text-muted-foreground">Welcome back, Collins Lagat!</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalSalesValue.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">
                +20.1% from last month
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Stock</CardTitle>
              <Boxes className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalStock}</div>
              <p className="text-xs text-muted-foreground">
                +10.5% from last month
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Sales</CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+{sales.length}</div>
              <p className="text-xs text-muted-foreground">
                +19% from last month
              </p>
            </CardContent>
          </Card>
           <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Low Stock</CardTitle>
              <Info className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">{lowStockCount}</div>
              <p className="text-xs text-muted-foreground">
                {outOfStockCount} items out of stock
              </p>
            </CardContent>
          </Card>
        </div>
        <div className="grid gap-4 mt-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Overview</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <ChartContainer config={salesChartConfig} className="h-[350px] w-full">
              <LineChart accessibilityLayer data={salesDataForChart} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={(value) => `$${value / 1000}K`}
                />
                 <ChartTooltip
                  cursor={true}
                  content={<ChartTooltipContent />}
                />
                <Line
                  dataKey="sales"
                  type="monotone"
                  stroke="var(--color-sales)"
                  strokeWidth={2}
                  dot={{
                    fill: "var(--color-sales)",
                  }}
                  activeDot={{
                    r: 6,
                  }}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Recent Sales</CardTitle>
            <CardDescription>
              You made {sales.length} sales this month.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead className="hidden sm:table-cell">
                    Transaction ID
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    Status
                  </TableHead>
                  <TableHead className="hidden md:table-cell">
                    Date
                  </TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <div className="font-medium">John Doe</div>
                    <div className="hidden text-sm text-muted-foreground md:inline">
                      +254712345678
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell font-mono text-xs">
                    SGE4K4Z3A1
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge className="text-xs" variant="secondary">
                      Completed
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    2023-06-23
                  </TableCell>
                  <TableCell className="text-right">$250.00</TableCell>
                </TableRow>
                 <TableRow>
                  <TableCell>
                    <div className="font-medium">Jane Smith</div>
                     <div className="hidden text-sm text-muted-foreground md:inline">
                      +254798765432
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell font-mono text-xs">
                    SGE4K4Z3B2
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge className="text-xs" variant="destructive">
                      Failed
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    2023-06-24
                  </TableCell>
                  <TableCell className="text-right">$150.00</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
