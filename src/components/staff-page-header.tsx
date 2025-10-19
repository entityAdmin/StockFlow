
"use client";

import { Button } from "./ui/button";
import { UserNav } from "./user-nav";
import { ScanLine, Bell, PlusCircle, WifiOff } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { Badge } from "./ui/badge";

export function StaffPageHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/50 px-4 backdrop-blur-md sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold text-foreground/80">The Corner Shop</h1>
        <Badge variant="outline" className="gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
            Online
        </Badge>
        {/* <Badge variant="destructive" className="gap-2">
            <WifiOff className="h-3 w-3" />
            Offline - Sync Pending
        </Badge> */}
      </div>
      <div className="ml-auto flex items-center gap-2">
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-1">
                    <PlusCircle className="h-4 w-4"/>
                    Quick Action
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                    <Link href="/staff/inventory">
                      <ScanLine className="mr-2 h-4 w-4" />
                      Scan Product
                    </Link>
                </DropdownMenuItem>
                 <DropdownMenuItem asChild>
                    <Link href="/staff/sales">
                      <PlusCircle className="mr-2 h-4 w-4" />
                      New Sale
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
        <Button variant="outline" size="icon" className="h-8 w-8">
            <Bell className="h-4 w-4" />
            <span className="sr-only">Toggle notifications</span>
        </Button>
        <UserNav />
      </div>
    </header>
  );
}
