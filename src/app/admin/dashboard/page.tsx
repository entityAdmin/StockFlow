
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
import { Button } from "@/components/ui/button";
import { Users, LifeBuoy, AlertTriangle, Radio, Mail, Bell, Server, Database } from "lucide-react";
import { ChartContainer, ChartTooltip, ChartTooltipContent, PieChart, Pie, Cell } from "@/components/ui/chart";
import { LineChart, XAxis, YAxis, Line, CartesianGrid, Tooltip as RechartsTooltip } from "recharts";

const chartConfig = {
  latency: { label: "Latency (ms)", color: "hsl(var(--primary))" },
  queries: { label: "DB Queries", color: "hsl(var(--accent))" },
};

const performanceData = [
    { time: "12:00", latency: 50, queries: 1200 },
    { time: "12:05", latency: 55, queries: 1350 },
    { time: "12:10", latency: 48, queries: 1100 },
    { time: "12:15", latency: 62, queries: 1500 },
    { time: "12:20", latency: 58, queries: 1420 },
];

const clientData = [
  { name: 'Kenya', value: 400, fill: 'var(--color-chart-1)' },
  { name: 'Uganda', value: 300, fill: 'var(--color-chart-2)' },
  { name: 'Tanzania', value: 200, fill: 'var(--color-chart-3)' },
  { name: 'Rwanda', value: 100, fill: 'var(--color-chart-4)' },
];


export default function AdminDashboardPage() {
  return (
    <div className="flex flex-col gap-6">
       <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>
            <div className="flex items-center gap-2 text-sm flex-wrap">
                <Badge variant="secondary" className="bg-green-500/80 text-white">
                    <Radio className="mr-1 h-3 w-3 animate-pulse"/>
                    System Operational
                </Badge>
                <span className="hidden sm:inline">99.98% Uptime</span>
                <span className="hidden lg:inline"><b>1,204</b> Active Users</span>
            </div>
        </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Clients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">452</div>
            <p className="text-xs text-muted-foreground">+20 since last hour</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Support Tickets</CardTitle>
            <LifeBuoy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12 <span className="text-sm font-normal text-muted-foreground">/ 5 resolved</span></div>
            <p className="text-xs text-muted-foreground">3 new tickets today</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">3</div>
            <p className="text-xs text-muted-foreground">API errors in last 24h</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Integrations Health</CardTitle>
            <div className="flex gap-1">
                <Radio className="h-4 w-4 text-green-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">All Systems Go</div>
            <div className="flex gap-2 text-xs text-muted-foreground">
                <Mail className="h-4 w-4 text-green-500"/>
                <Bell className="h-4 w-4 text-green-500"/>
                <Database className="h-4 w-4 text-green-500"/>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 grid-cols-1 lg:grid-cols-7">
        <Card className="col-span-1 lg:col-span-4">
          <CardHeader>
            <CardTitle className="font-headline">Platform Performance</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <LineChart accessibilityLayer data={performanceData}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="time" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis yAxisId="left" orientation="left" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis yAxisId="right" orientation="right" tickLine={false} axisLine={false} tickMargin={8} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line yAxisId="left" dataKey="latency" type="monotone" stroke="var(--color-latency)" strokeWidth={2} dot={true} />
                <Line yAxisId="right" dataKey="queries" type="monotone" stroke="var(--color-queries)" strokeWidth={2} dot={true} />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card className="col-span-1 lg:col-span-3">
          <CardHeader>
            <CardTitle className="font-headline">Client Distribution</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
             <ChartContainer config={{}} className="h-[300px] w-full">
                <PieChart>
                    <Pie data={clientData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                         {clientData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                    </Pie>
                    <RechartsTooltip content={<ChartTooltipContent />} />
                </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader>
          <CardTitle className="font-headline">Active Sessions & System Logs</CardTitle>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Client Name</TableHead>
                        <TableHead className="hidden md:table-cell">Business ID</TableHead>
                        <TableHead>Last Active</TableHead>
                        <TableHead className="hidden sm:table-cell">API Calls Today</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead><span className="sr-only">Actions</span></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <TableRow>
                        <TableCell>The Corner Shop</TableCell>
                        <TableCell className="hidden md:table-cell">BIZ-001</TableCell>
                        <TableCell>2 minutes ago</TableCell>
                        <TableCell className="hidden sm:table-cell">1,204</TableCell>
                        <TableCell><Badge variant="secondary" className="bg-green-500/80">Active</Badge></TableCell>
                        <TableCell className="text-right"><Button variant="ghost" size="sm">View Logs</Button></TableCell>
                    </TableRow>
                     <TableRow>
                        <TableCell>Gadget Heaven</TableCell>
                        <TableCell className="hidden md:table-cell">BIZ-002</TableCell>
                        <TableCell>1 hour ago</TableCell>
                        <TableCell className="hidden sm:table-cell">543</TableCell>
                        <TableCell><Badge variant="secondary" className="bg-green-500/80">Active</Badge></TableCell>
                        <TableCell className="text-right"><Button variant="ghost" size="sm">View Logs</Button></TableCell>
                    </TableRow>
                     <TableRow>
                        <TableCell>Style Emporium</TableCell>
                        <TableCell className="hidden md:table-cell">BIZ-003</TableCell>
                        <TableCell>2 days ago</TableCell>
                        <TableCell className="hidden sm:table-cell">102</TableCell>
                        <TableCell><Badge variant="destructive">Suspended</Badge></TableCell>
                        <TableCell className="text-right"><Button variant="ghost" size="sm">View Logs</Button></TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </CardContent>
       </Card>
    </div>
  );
}
