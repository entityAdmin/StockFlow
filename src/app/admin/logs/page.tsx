
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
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
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { File } from "lucide-react";

const logs = [
  { timestamp: "2025-10-18 14:01", user: "Kareithi", action: "Updated Client Plan", ip: "105.0.12.4", result: "Success" },
  { timestamp: "2025-10-18 14:00", user: "system", action: "DB Backup", ip: "N/A", result: "Success" },
  { timestamp: "2025-10-18 13:55", user: "jane.doe@example.com", action: "Login Attempt", ip: "192.168.1.1", result: "Failed" },
];

export const dynamic = 'force-dynamic';

export default function AdminLogsPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold font-headline">System Logs / Audit Trail</h1>
      
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <CardTitle>Event Logs</CardTitle>
            <div className="flex flex-wrap items-center gap-4">
                 <div className="flex items-center space-x-2">
                    <Switch id="critical-only" />
                    <Label htmlFor="critical-only">Critical Only</Label>
                </div>
                <Select>
                    <SelectTrigger className="w-full sm:w-[180px]">
                        <SelectValue placeholder="Filter by user" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Users</SelectItem>
                        <SelectItem value="kareithi">Kareithi</SelectItem>
                        <SelectItem value="system">System</SelectItem>
                    </SelectContent>
                </Select>
                 <Button variant="outline" className="w-full sm:w-auto"><File className="mr-2 h-4 w-4"/>Export Logs</Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>User</TableHead>
                <TableHead className="hidden sm:table-cell">Action</TableHead>
                <TableHead className="hidden md:table-cell">IP Address</TableHead>
                <TableHead>Result</TableHead>
                <TableHead className="text-right">Details</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {logs.map((log, index) => (
                <TableRow key={index}>
                  <TableCell className="font-mono text-xs">{log.timestamp}</TableCell>
                  <TableCell>{log.user}</TableCell>
                  <TableCell className="hidden sm:table-cell">{log.action}</TableCell>
                  <TableCell className="hidden md:table-cell font-mono text-xs">{log.ip}</TableCell>
                  <TableCell>
                    <Badge variant={log.result === 'Success' ? 'secondary' : 'destructive'} className={log.result === 'Success' ? 'bg-green-500/80' : ''}>
                      {log.result}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">View</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
         <CardFooter>
            <div className="text-xs text-muted-foreground">
                Showing <strong>1-3</strong> of <strong>1,423</strong> logs.
            </div>
        </CardFooter>
      </Card>
    </div>
  );
}
