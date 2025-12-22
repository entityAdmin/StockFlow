
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { User, ShieldCheck, Bell, Palette, LifeBuoy, LogOut } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export const dynamic = 'force-dynamic';

export default function StaffProfilePage() {

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold font-headline">My Profile & Settings</h1>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><User className="w-5 h-5" />My Profile</CardTitle>
          <CardDescription>Manage your personal information.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center">
                <User className="w-12 h-12 text-muted-foreground" />
            </div>
            <div className="space-y-4 flex-1">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <Label>First Name</Label>
                        <Input defaultValue="Staff" readOnly />
                    </div>
                    <div>
                        <Label>Last Name</Label>
                        <Input defaultValue="User" readOnly />
                    </div>
                </div>
                 <div>
                    <Label>Email</Label>
                    <Input type="email" defaultValue="staff@stockflow.com" readOnly />
                </div>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline">Change Password</Button>
            <Button disabled>Save Changes</Button>
          </div>
        </CardContent>
      </Card>

       <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-green-500" />My Permissions</CardTitle>
          <CardDescription>Understand what actions you can perform in the app.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-md bg-muted/50">
                <p className="font-medium">Process Sales</p>
                <ShieldCheck className="w-5 h-5 text-green-500" />
            </div>
             <div className="flex items-center justify-between p-3 rounded-md bg-muted/50">
                <p className="font-medium">View Inventory</p>
                <ShieldCheck className="w-5 h-5 text-green-500" />
            </div>
             <div className="flex items-center justify-between p-3 rounded-md bg-muted/50">
                <p className="font-medium text-muted-foreground">Adjust Stock</p>
                <div className="w-5 h-5 bg-muted rounded-full" />
            </div>
             <div className="flex items-center justify-between p-3 rounded-md bg-muted/50">
                <p className="font-medium text-muted-foreground">View Reports</p>
                <div className="w-5 h-5 bg-muted rounded-full" />
            </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Palette className="w-5 h-5" />App Settings</CardTitle>
          <CardDescription>Customize the look and feel of the app.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
                <Label htmlFor="theme" className="flex items-center gap-2">
                    <Palette className="w-4 h-4"/> Theme
                </Label>
                <ThemeToggle />
            </div>
            <Separator/>
            <div className="flex items-center justify-between">
                <Label htmlFor="low-stock-alerts" className="flex items-center gap-2">
                    <Bell className="w-4 h-4" /> Low Stock Alerts
                </Label>
                <Switch id="low-stock-alerts" defaultChecked />
            </div>
             <div className="flex items-center justify-between">
                <Label htmlFor="new-product-alerts" className="flex items-center gap-2">
                    <Bell className="w-4 h-4" /> New Product Added
                </Label>
                <Switch id="new-product-alerts" />
            </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><LifeBuoy className="w-5 h-5"/>Support</CardTitle>
          <CardDescription>Need help? Contact your manager or raise a ticket.</CardDescription>
        </CardHeader>
        <CardContent className="flex gap-2">
            <Button variant="outline">Contact Manager</Button>
            <Button variant="secondary" disabled>Raise Support Ticket</Button>
        </CardContent>
      </Card>
       <div className="flex justify-center">
            <Button variant="destructive" className="w-full max-w-xs">
                <LogOut className="mr-2 h-4 w-4"/> Log Out
            </Button>
       </div>
    </div>
  );
}
