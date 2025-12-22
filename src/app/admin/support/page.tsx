
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const tickets = [
    { id: "#TK-0258", client: "AlphaMart Ltd", avatar: "https://i.pravatar.cc/150?u=alpha", subject: "Unable to scan barcode on checkout", priority: "High", status: "Open", updated: "10m ago" },
    { id: "#TK-0259", client: "Gadget Heaven", avatar: "https://i.pravatar.cc/150?u=gadget", subject: "M-PESA integration not syncing", priority: "High", status: "In Progress", updated: "1h ago" },
    { id: "#TK-0260", client: "Style Emporium", avatar: "https://i.pravatar.cc/150?u=style", subject: "Question about reporting features", priority: "Low", status: "Resolved", updated: "1d ago" },
]

export const dynamic = 'force-dynamic';

export default function AdminSupportPage() {
  return (
    <div className="flex flex-col gap-6">
        <h1 className="text-3xl font-bold font-headline">Support Tickets</h1>

        <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-6">
            {/* Filters Sidebar */}
            <Card className="hidden md:block">
                <CardHeader>
                    <CardTitle>Filters</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Status</h4>
                        <Button variant="link" className="p-0 h-auto text-muted-foreground">All</Button><br/>
                        <Button variant="link" className="p-0 h-auto">Open</Button><br/>
                        <Button variant="link" className="p-0 h-auto text-muted-foreground">In Progress</Button><br/>
                        <Button variant="link" className="p-0 h-auto text-muted-foreground">Resolved</Button>
                    </div>
                     <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Priority</h4>
                        <Button variant="link" className="p-0 h-auto text-muted-foreground">All</Button><br/>
                        <Button variant="link" className="p-0 h-auto text-destructive">High</Button><br/>
                        <Button variant="link" className="p-0 h-auto text-yellow-500">Medium</Button><br/>
                        <Button variant="link" className="p-0 h-auto text-green-500">Low</Button>
                    </div>
                </CardContent>
            </Card>

            {/* Main Content */}
            <div className="col-span-1">
                <Tabs defaultValue="all">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
                        <TabsList>
                            <TabsTrigger value="all">All</TabsTrigger>
                            <TabsTrigger value="open">Open</TabsTrigger>
                            <TabsTrigger value="in-progress">In Progress</TabsTrigger>
                            <TabsTrigger value="resolved">Resolved</TabsTrigger>
                        </TabsList>
                        <div className="relative w-full sm:w-auto">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search tickets..." className="pl-8" />
                        </div>
                    </div>
                    <TabsContent value="all" className="space-y-4">
                       {tickets.map(ticket => (
                            <Card key={ticket.id}>
                                <CardHeader className="flex flex-col sm:flex-row items-start gap-4 space-y-0">
                                    <Avatar>
                                        <AvatarImage src={ticket.avatar} />
                                        <AvatarFallback>{ticket.client.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1">
                                        <CardTitle>{ticket.subject}</CardTitle>
                                        <CardDescription>{ticket.client} - Updated {ticket.updated}</CardDescription>
                                    </div>
                                    <div className="flex items-center gap-2 pt-2 sm:pt-0">
                                        <Badge variant={ticket.priority === 'High' ? 'destructive' : 'secondary'}>{ticket.priority}</Badge>
                                        <Badge variant="outline">{ticket.status}</Badge>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground">Hey team, we're having an issue with our barcode scanner at the main checkout counter. It's not registering any scans...</p>
                                </CardContent>
                                <CardContent className="flex gap-2 flex-wrap">
                                    <Button>Reply</Button>
                                    <Button variant="outline">Assign</Button>
                                    <Button variant="secondary">Close</Button>
                                </CardContent>
                            </Card>
                       ))}
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    </div>
  );
}
