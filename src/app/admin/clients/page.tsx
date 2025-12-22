
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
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
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, PlusCircle, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const clients = [
    { id: 1, businessName: "AlphaMart Ltd", owner: "John Doe", plan: "Premium", status: "Active", createdOn: "10 Sep 2025", lastActive: "2h ago" },
    { id: 2, businessName: "Gadget Heaven", owner: "Jane Smith", plan: "Standard", status: "Active", createdOn: "15 Aug 2025", lastActive: "1d ago" },
    { id: 3, businessName: "Style Emporium", owner: "Emily White", plan: "Free", status: "Suspended", createdOn: "01 Jul 2025", lastActive: "2w ago" },
];


export const dynamic = 'force-dynamic';

export default function AdminClientsPage() {
  return (
    <div className="flex flex-col gap-6">
       <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <h1 className="text-3xl font-bold font-headline">Clients Management</h1>
            <div className="flex w-full sm:w-auto items-center gap-2">
                <div className="relative flex-1 sm:flex-initial">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search by name or ID..." className="pl-8 w-full sm:w-auto" />
                </div>
                <Button className="w-full sm:w-auto"><PlusCircle className="mr-2 h-4 w-4"/> Add Client</Button>
            </div>
        </div>

       <Card>
        <CardHeader>
          <CardTitle>Registered Businesses</CardTitle>
          <CardDescription>Oversee all businesses in the StockFlow ecosystem.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Business Name</TableHead>
                        <TableHead className="hidden md:table-cell">Owner</TableHead>
                        <TableHead className="hidden sm:table-cell">Plan</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="hidden lg:table-cell">Created On</TableHead>
                        <TableHead className="hidden md:table-cell">Last Active</TableHead>
                        <TableHead><span className="sr-only">Actions</span></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {clients.map(client => (
                        <TableRow key={client.id}>
                            <TableCell className="font-medium">{client.businessName}</TableCell>
                            <TableCell className="hidden md:table-cell">{client.owner}</TableCell>
                            <TableCell className="hidden sm:table-cell">{client.plan}</TableCell>
                            <TableCell>
                                <Badge variant={client.status === 'Active' ? 'secondary' : 'destructive'} className={client.status === 'Active' ? 'bg-green-500/80 text-white' : ''}>
                                    {client.status}
                                </Badge>
                            </TableCell>
                            <TableCell className="hidden lg:table-cell">{client.createdOn}</TableCell>
                            <TableCell className="hidden md:table-cell">{client.lastActive}</TableCell>
                            <TableCell className="text-right">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4"/></Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem>View Details</DropdownMenuItem>
                                        <DropdownMenuItem>Suspend</DropdownMenuItem>
                                        <DropdownMenuItem>Reset Password</DropdownMenuItem>
                                        <DropdownMenuItem className="text-destructive focus:text-destructive">Delete</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
        <CardFooter>
            <div className="text-xs text-muted-foreground">
                Showing <strong>1-{clients.length}</strong> of <strong>{clients.length}</strong> clients.
            </div>
        </CardFooter>
       </Card>
    </div>
  );
}
