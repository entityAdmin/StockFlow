
import { StaffSidebar } from "@/components/staff-sidebar";
import { StaffPageHeader } from "@/components/staff-page-header";

export default function StaffLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <StaffSidebar />
      <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
        <StaffPageHeader />
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
          {children}
        </main>
      </div>
    </div>
  );
}

    