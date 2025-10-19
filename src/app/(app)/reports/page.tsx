"use client";

import { useState, useEffect } from "react";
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
  XAxis,
  YAxis,
  Bar,
  Line,
  CartesianGrid,
} from "@/components/ui/chart";
import { ChartConfig } from "@/components/ui/chart";
import { salesDataForChart, products } from "@/lib/data";
import { analyzeSalesTrends } from "@/ai/flows/analyze-sales-trends";
import { Button } from "@/components/ui/button";
import { Bot } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"


const chartConfig: ChartConfig = {
  sales: {
    label: "Sales ($)",
    color: "hsl(var(--primary))",
  },
  units: {
    label: "Units Sold",
    color: "hsl(var(--accent))",
  },
};

const categorySalesData = [
    { category: 'Furniture', sales: 12500 },
    { category: 'Electronics', sales: 9800 },
    { category: 'Lighting', sales: 4200 },
    { category: 'Kitchenware', sales: 2100 },
];

function AiSalesAnalysis() {
  const [analysis, setAnalysis] = useState<{ summary: string; keyInsights: string[] } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalysis = async () => {
    setLoading(true);
    const result = await analyzeSalesTrends({
      salesData: JSON.stringify(salesDataForChart),
      startDate: "2024-01-01",
      endDate: "2024-07-31",
    });
    setAnalysis(result);
    setLoading(false);
  };
  
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle className="font-headline flex items-center gap-2">
                <Bot className="text-accent"/>
                AI Sales Trend Analysis
                </CardTitle>
                <CardDescription>Get AI-powered insights on your sales data.</CardDescription>
            </div>
            <Button onClick={handleAnalysis} disabled={loading}>
                {loading ? "Analyzing..." : "Analyze Trends"}
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        {loading && (
             <div className="space-y-4">
                <Skeleton className="h-6 w-1/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-6 w-1/3 mt-4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
             </div>
        )}
        {analysis && (
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Summary</h3>
              <p className="text-sm text-muted-foreground">{analysis.summary}</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Key Insights</h3>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                {analysis.keyInsights.map((insight, index) => (
                  <li key={index}>{insight}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold font-headline">Reports & Analytics</h1>
            <Select defaultValue="last-30-days">
                <SelectTrigger className="w-[180px]">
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
        
        <AiSalesAnalysis />

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Monthly Sales</CardTitle>
            <CardDescription>A line chart showing monthly sales revenue.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
              <LineChart accessibilityLayer data={salesDataForChart}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis tickLine={false} axisLine={false} tickMargin={8} />
                <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                <Line dataKey="sales" type="monotone" stroke="var(--color-sales)" strokeWidth={2} dot={false} />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Sales by Category</CardTitle>
            <CardDescription>A bar chart showing sales revenue per product category.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
              <BarChart accessibilityLayer data={categorySalesData} layout="vertical">
                <YAxis
                  dataKey="category"
                  type="category"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  width={80}
                />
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
