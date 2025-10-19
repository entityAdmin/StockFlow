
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
import { Button } from "@/components/ui/button";
import { DollarSign, Package, AlertTriangle, ScanLine, PlusCircle } from "lucide-react";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  LineChart,
  XAxis,
  YAxis,
  Line,
  CartesianGrid,
} from "@/components/ui/chart";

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
    { activity: "Processed Sale #1023", value: "KES 2,450", time: "5 min ago" },
    { activity: "Item 'Wireless Keyboard' stock is low", value: "8 units left", time: "15 min ago"},
    { activity: "Processed Sale #1022", value: "KES 850", time: "30 min ago"},
    { activity: "Manager updated 'Standing Desk' details", value: "", time: "1 hour ago"},
]


export default function StaffDashboardPage() {
  return (
    <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold font-headline">Staff Dashboard</h1>
            <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="gap-1">
                    <ScanLine className="h-4 w-4" />
                    Scan Product
                </Button>
                <Button size="sm" className="gap-1">
                    <PlusCircle className="h-4 w-4" />
                    New Sale
                </Button>
            </div>
        </div>
        <Badge variant="destructive" className="justify-start w-fit">
            <AlertTriangle className="mr-2 h-4 w-4" /> 3 items need restocking in your zone
        </Badge>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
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
                        <TableRow key={index}>
                            <TableCell className="font-medium">{item.activity}</TableCell>
                            <TableCell className="text-muted-foreground">{item.value}</TableCell>
                            <TableCell className="text-right text-muted-foreground">{item.time}</TableCell>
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
                <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                <Line dataKey="sales" type="monotone" stroke="var(--color-sales)" strokeWidth={2} dot={false} />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

    