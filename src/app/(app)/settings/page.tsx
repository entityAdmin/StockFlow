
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
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { UserPlus, Wifi, Copy } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

export default function SettingsPage() {
    const { toast } = useToast();

    const copyToClipboard = () => {
        navigator.clipboard.writeText("BIZ-001");
        toast({
            title: "Copied to clipboard!",
            description: "Business ID has been copied.",
        });
    }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold font-headline">Settings</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Manage your personal information.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
             <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                    <Label>First Name</Label>
                    <p className="text-muted-foreground">Collins</p>
                </div>
                <div className="space-y-1">
                    <Label>Last Name</Label>
                    <p className="text-muted-foreground">Lagat</p>
                </div>
            </div>
             <div className="space-y-1">
                <Label>Email</Label>
                <p className="text-muted-foreground">collins.lagat@example.com</p>
            </div>
             <div className="space-y-1">
                <Label>Business ID</Label>
                <div className="flex items-center gap-2">
                    <p className="text-muted-foreground font-mono">BIZ-001</p>
                    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={copyToClipboard}>
                        <Copy className="h-4 w-4"/>
                    </Button>
                </div>
            </div>
          </div>
          <Dialog>
            <DialogTrigger asChild>
                <Button>Edit Profile</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Edit Profile</DialogTitle>
                    <DialogDescription>
                        Make changes to your personal information here. Click save when you're done.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="firstName" className="text-right">First Name</Label>
                        <Input id="firstName" defaultValue="Collins" className="col-span-3" />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="lastName" className="text-right">Last Name</Label>
                        <Input id="lastName" defaultValue="Lagat" className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="email" className="text-right">Email</Label>
                        <Input id="email" type="email" defaultValue="collins.lagat@example.com" className="col-span-3" />
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="submit">Save changes</Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>User Management</CardTitle>
          <CardDescription>Manage team members and their roles.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex justify-end mb-4">
                <Dialog>
                    <DialogTrigger asChild>
                        <Button><UserPlus className="mr-2 h-4 w-4"/>Invite User</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Invite User</DialogTitle>
                            <DialogDescription>
                                Enter the email and role for the new team member.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="email" className="text-right">Email</Label>
                                <Input id="email" type="email" placeholder="name@example.com" className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="role" className="text-right">Role</Label>
                                <Select>
                                    <SelectTrigger className="col-span-3">
                                        <SelectValue placeholder="Select a role" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="admin">Admin</SelectItem>
                                        <SelectItem value="staff">Staff</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button type="submit">Send Invitation</Button>
                            </DialogClose>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <div>
                <p className="font-medium">Staff User</p>
                <p className="text-sm text-muted-foreground">staff@stockflow.com</p>
              </div>
              <Select defaultValue="staff">
                <SelectTrigger className="w-full sm:w-[120px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="staff">Staff</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>Customize the look and feel of the app.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
                <Label htmlFor="theme">Theme</Label>
                <ThemeToggle />
            </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Wifi className="h-5 w-5"/>RFID Configuration</CardTitle>
          <CardDescription>Manage RFID readers and scanning settings.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div>
              <p className="font-medium">Enable RFID Tracking</p>
              <p className="text-sm text-muted-foreground">Use RFID for real-time inventory updates.</p>
            </div>
            <Switch id="rfid-enabled" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="rfid-reader">Active RFID Reader</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select a reader" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="reader-1">Reader 1 (Warehouse A)</SelectItem>
                <SelectItem value="reader-2">Reader 2 (Shop Floor)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button variant="outline">Scan for Readers</Button>
        </CardContent>
      </Card>
    </div>
  );
}
