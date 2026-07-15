import { cn } from '@/lib/utils';

export function Loading({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'flex items-center justify-center h-full',
        className
      )}
    >
      <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-transparent" />
    </div>
  );
}
