
import { AdminSidebar } from "@/components/admin-sidebar";
import { AdminPageHeader } from "@/components/admin-page-header";
import { AiChatbox } from "@/components/ai-chatbox";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background text-foreground">
      <AdminSidebar />
      <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
        <AdminPageHeader />
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
          {children}
        </main>
      </div>
      <AiChatbox />
    </div>
  );
}
