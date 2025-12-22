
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
import { Radio } from "lucide-react";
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

const errorSourcesData = [
  { name: 'Network', value: 12, fill: 'var(--color-chart-1)' },
  { name: 'Auth', value: 5, fill: 'var(--color-chart-2)' },
  { name: 'DB', value: 8, fill: 'var(--color-chart-3)' },
];


export const dynamic = 'force-dynamic';

export default function AdminReportsPage() {
  return (
    <div className="flex flex-col gap-6">
       <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold font-headline">System Health & Monitoring</h1>
        </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">API Uptime</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">99.92%</div>
            <p className="text-xs text-muted-foreground">Last 24 hours</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Database Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold flex items-center gap-2">
                <Radio className="h-4 w-4 text-green-500 animate-pulse"/> Online
            </div>
            <p className="text-xs text-muted-foreground">No incidents reported</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Error Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0.04%</div>
            <p className="text-xs text-muted-foreground">vs 0.02% last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Last Backup</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2 hours ago</div>
            <p className="text-xs text-muted-foreground">Next in 22 hours</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 grid-cols-1 lg:grid-cols-7">
        <Card className="col-span-1 lg:col-span-4">
          <CardHeader>
            <CardTitle className="font-headline">API Request Volume</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <LineChart accessibilityLayer data={performanceData}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="time" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis yAxisId="left" orientation="left" tickLine={false} axisLine={false} tickMargin={8} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line yAxisId="left" dataKey="latency" type="monotone" stroke="var(--color-latency)" strokeWidth={2} dot={true} />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card className="col-span-1 lg:col-span-3">
          <CardHeader>
            <CardTitle className="font-headline">Error Sources</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
             <ChartContainer config={{}} className="h-[300px] w-full">
                <PieChart>
                    <Pie data={errorSourcesData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                         {errorSourcesData.map((entry, index) => (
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
          <CardTitle className="font-headline">System Alerts</CardTitle>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="hidden sm:table-cell">Timestamp</TableHead>
                        <TableHead>Service</TableHead>
                        <TableHead>Severity</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead><span className="sr-only">Actions</span></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <TableRow>
                        <TableCell className="hidden sm:table-cell">10:02 AM</TableCell>
                        <TableCell>API</TableCell>
                        <TableCell><Badge variant="destructive">High</Badge></TableCell>
                        <TableCell>Timeout detected on checkout endpoint</TableCell>
                        <TableCell className="text-right"><Button variant="outline" size="sm">Restart Node</Button></TableCell>
                    </TableRow>
                     <TableRow>
                        <TableCell className="hidden sm:table-cell">10:05 AM</TableCell>
                        <TableCell>DB</TableCell>
                        <TableCell><Badge variant="secondary" className="bg-yellow-400 text-black">Medium</Badge></TableCell>
                        <TableCell>Delayed response from DB cluster</TableCell>
                        <TableCell className="text-right"><Button variant="outline" size="sm">View Logs</Button></TableCell>
                    </TableRow>
                     <TableRow>
                        <TableCell className="hidden sm:table-cell">10:10 AM</TableCell>
                        <TableCell>All</TableCell>
                        <TableCell><Badge variant="secondary" className="bg-green-500 text-white">Nominal</Badge></TableCell>
                        <TableCell>All systems running normally</TableCell>
                        <TableCell></TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </CardContent>
       </Card>
    </div>
  );
}
