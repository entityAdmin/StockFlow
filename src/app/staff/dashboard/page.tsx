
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
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DollarSign, Package, AlertTriangle, ScanLine, PlusCircle, TrendingUp, CheckCircle, Info } from "lucide-react";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  LineChart,
  XAxis,
  YAxis,
  Line,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "@/components/ui/chart";
import Link from "next/link";

const salesData = [
    { time: '9 AM', sales: 120 },
    { time: '10 AM', sales: 200 },
    { time: '11 AM', sales: 150 },
    { time: '12 PM', sales: 300 },
    { time: '1 PM', sales: 250 },
    { time: '2 PM', sales: 180 },
    { time: '3 PM', sales: 400 },
]

const recentActivity = [
    { icon: CheckCircle, activity: "Processed Sale #1023", value: "KES 2,450", time: "5 min ago", color: "text-green-500" },
    { icon: AlertTriangle, activity: "Item 'Wireless Keyboard' stock is low", value: "8 units left", time: "15 min ago", color: "text-yellow-500"},
    { icon: CheckCircle, activity: "Processed Sale #1022", value: "KES 850", time: "30 min ago", color: "text-green-500"},
    { icon: Info, activity: "Manager updated 'Standing Desk' details", value: "", time: "1 hour ago", color: "text-blue-500"},
]

const stockStatusData = [
    { name: 'In Stock', value: 85, fill: 'hsl(var(--chart-1))'},
    { name: 'Low Stock', value: 10, fill: 'hsl(var(--chart-2))'},
    { name: 'Out of Stock', value: 5, fill: 'hsl(var(--destructive))'},
]


export default function StaffDashboardPage() {
  return (
    <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold font-headline">Welcome, Staff User</h1>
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
        <Badge variant="destructive" className="justify-start w-fit">
            <AlertTriangle className="mr-2 h-4 w-4" /> 3 items need restocking in your zone
        </Badge>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Sales</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">KES 12,450</div>
            <p className="text-xs text-muted-foreground">+15% from yesterday</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Items Sold</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">32</div>
            <p className="text-xs text-muted-foreground">in 12 transactions</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">3</div>
            <p className="text-xs text-muted-foreground">items below threshold</p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Tasks</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">e.g. stock counts</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle className="font-headline">Activity Feed</CardTitle>
            <CardDescription>Recent events relevant to you.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
                <TableBody>
                    {recentActivity.map((item, index) => (
                        <TableRow key={index} className="hover:bg-muted/50 cursor-pointer">
                            <TableCell className="w-10">
                                <item.icon className={`h-5 w-5 ${item.color}`} />
                            </TableCell>
                            <TableCell className="font-medium">{item.activity}</TableCell>
                            <TableCell className="text-muted-foreground">{item.value}</TableCell>
                            <TableCell className="text-right text-muted-foreground text-xs">{item.time}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card className="col-span-4 lg:col-span-3">
          <CardHeader>
            <CardTitle className="font-headline">Sales by Hour</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={{ sales: { label: 'Sales', color: 'hsl(var(--primary))'}}} className="h-[250px] w-full">
              <LineChart accessibilityLayer data={salesData} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="time" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis tickLine={false} axisLine={false} tickMargin={8} />
                <ChartTooltip cursor={true} content={<ChartTooltipContent />} />
                <Line dataKey="sales" type="monotone" stroke="var(--color-sales)" strokeWidth={2} dot={{fill: "var(--color-sales)"}} activeDot={{ r: 6 }} />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
         <Card className="col-span-4 lg:col-span-2">
            <CardHeader>
                <CardTitle className="font-headline">Stock Status</CardTitle>
                 <CardDescription className="text-xs">Your assigned area</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={{}} className="mx-auto aspect-square h-[150px]">
                    <PieChart>
                        <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                        <Pie data={stockStatusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={60} innerRadius={40}>
                             {stockStatusData.map((entry) => (
                                <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                            ))}
                        </Pie>
                    </PieChart>
                </ChartContainer>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
