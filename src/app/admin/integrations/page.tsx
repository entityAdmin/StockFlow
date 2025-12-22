
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlusCircle } from "lucide-react";

const integrations = [
    { name: "M-PESA STK Push", status: "Connected", lastSync: "2m ago", successRate: "99.8%" },
    { name: "SendGrid Email", status: "Connected", lastSync: "1m ago", successRate: "100%" },
    { name: "Google Cloud Backup", status: "Disconnected", lastSync: "2d ago", successRate: "N/A" },
]

export const dynamic = 'force-dynamic';

export default function AdminIntegrationsPage() {
  return (
    <div className="flex flex-col gap-6">
       <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <h1 className="text-3xl font-bold font-headline">Integrations & API Management</h1>
            <Button><PlusCircle className="mr-2 h-4 w-4"/> Add Integration</Button>
        </div>
        
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {integrations.map((item, index) => (
             <Card key={index}>
                <CardHeader>
                    <CardTitle>{item.name}</CardTitle>
                    <CardDescription>
                        <Badge variant={item.status === 'Connected' ? 'secondary' : 'destructive'} className={item.status === 'Connected' ? 'bg-green-500/80' : ''}>
                            {item.status}
                        </Badge>
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                    <p className="text-sm text-muted-foreground">Last sync: {item.lastSync}</p>
                    <p className="text-sm text-muted-foreground">Success Rate: {item.successRate}</p>
                     <div className="flex gap-2 pt-2 flex-wrap">
                        <Button variant="outline" size="sm">View Logs</Button>
                        <Button variant="secondary" size="sm">Reauthorize</Button>
                    </div>
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
}
