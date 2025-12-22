
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

const announcements = [
    { title: "Scheduled Maintenance Downtime", posted: "Oct 15, 2025", status: "Active", audience: "All Clients" },
    { title: "New Feature: AI-Powered Reordering", posted: "Oct 10, 2025", status: "Expired", audience: "Premium Plan" },
    { title: "Upcoming Holiday Hours", posted: "Oct 01, 2025", status: "Scheduled", audience: "All Clients" },
]

export const dynamic = 'force-dynamic';

export default function AdminAnnouncementsPage() {
  return (
    <div className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <h1 className="text-3xl font-bold font-headline">Announcements & Broadcasts</h1>
            <Button><PlusCircle className="mr-2 h-4 w-4"/> New Announcement</Button>
        </div>
        
        <div className="grid gap-4">
            {announcements.map((item, index) => (
                 <Card key={index}>
                    <CardHeader>
                        <div className="flex flex-col sm:flex-row justify-between items-start gap-2">
                            <div>
                                <CardTitle>{item.title}</CardTitle>
                                <CardDescription>Posted: {item.posted} | Audience: {item.audience}</CardDescription>
                            </div>
                            <Badge variant={item.status === 'Active' ? 'default' : item.status === 'Scheduled' ? 'secondary' : 'outline'} className="mt-2 sm:mt-0">
                                {item.status}
                            </Badge>
                        </div>
                    </CardHeader>
                    <CardContent className="flex gap-2">
                        <Button variant="outline">View / Edit</Button>
                        <Button variant="destructive">Delete</Button>
                    </CardContent>
                </Card>
            ))}
        </div>
    </div>
  );
}
