
import { Button } from "./ui/button";
import { UserNav } from "./user-nav";
import { Search, Bell } from "lucide-react";
import { Input } from "./ui/input";

export function AdminPageHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/50 px-4 backdrop-blur-md sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
      <div className="flex items-center gap-2">
        <h1 className="text-lg font-semibold text-foreground/80">StockFlow System Admin Console</h1>
      </div>
      <div className="ml-auto flex items-center gap-4">
        <div className="relative md:grow-0">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
                type="search"
                placeholder="Global Search..."
                className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
            />
        </div>
        <Button variant="outline" size="icon" className="h-8 w-8">
            <Bell className="h-4 w-4" />
            <span className="sr-only">Toggle notifications</span>
        </Button>
        <UserNav />
      </div>
    </header>
  );
}

    