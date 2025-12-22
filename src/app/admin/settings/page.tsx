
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { ThemeToggle } from "@/components/theme-toggle";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";


export const dynamic = 'force-dynamic';

export default function AdminSettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold font-headline">Platform Settings</h1>
      
      <Tabs defaultValue="profile">
        <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="system">System</TabsTrigger>
            <TabsTrigger value="appearance">Appearance</TabsTrigger>
            <TabsTrigger value="branding">Branding</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
            <Card>
                <CardHeader>
                <CardTitle>Admin Profile</CardTitle>
                <CardDescription>Manage your personal administrator account.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input id="name" defaultValue="Admin User" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" defaultValue="admin@stockflow.com" />
                    </div>
                    <Button>Change Password</Button>
                </CardContent>
            </Card>
        </TabsContent>
         <TabsContent value="system">
            <Card>
                <CardHeader>
                <CardTitle>System Preferences</CardTitle>
                <CardDescription>Configure system-wide operational settings.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="space-y-2">
                        <Label htmlFor="log-retention">Log Retention</Label>
                        <Select>
                            <SelectTrigger>
                                <SelectValue placeholder="Select log retention period" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="30">30 days</SelectItem>
                                <SelectItem value="60">60 days</SelectItem>
                                <SelectItem value="90">90 days</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="backup-schedule">Backup Schedule</Label>
                        <Select>
                            <SelectTrigger>
                                <SelectValue placeholder="Select backup frequency" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="daily">Daily</SelectItem>
                                <SelectItem value="weekly">Weekly</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <div>
                        <p className="font-medium">Enable Email Notifications</p>
                        <p className="text-sm text-muted-foreground">Receive alerts for critical system events.</p>
                        </div>
                        <Switch id="email-enabled" defaultChecked />
                    </div>
                </CardContent>
            </Card>
        </TabsContent>
         <TabsContent value="appearance">
            <Card>
                <CardHeader>
                <CardTitle>Appearance</CardTitle>
                <CardDescription>Customize the look and feel of the admin console.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="theme">Theme</Label>
                        <ThemeToggle />
                    </div>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="branding">
            <Card>
                <CardHeader>
                <CardTitle>Branding</CardTitle>
                <CardDescription>Manage StockFlow branding settings.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <div>
                        <p className="font-medium">Show "Powered by Entity AI"</p>
                        <p className="text-sm text-muted-foreground">Display branding in the client application footer.</p>
                        </div>
                        <Switch id="branding-enabled" defaultChecked />
                    </div>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
