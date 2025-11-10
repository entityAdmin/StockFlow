import { Warehouse } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AppLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-lg font-bold font-headline text-primary", className)}>
      <Warehouse className="h-6 w-6" />
      <span>StockFlow</span>
    </div>
  );
}
