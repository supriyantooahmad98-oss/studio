import { type LucideIcon } from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface SummaryCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  variant?: 'default' | 'destructive';
}

export default function SummaryCard({
  title,
  value,
  icon: Icon,
  variant = 'default',
}: SummaryCardProps) {
  return (
    <Card
      className={cn(
        'transition-all hover:shadow-md',
        variant === 'destructive' && 'border-destructive/50 bg-destructive/5'
      )}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon
          className={cn(
            'h-5 w-5 text-muted-foreground',
            variant === 'destructive' && 'text-destructive'
          )}
        />
      </CardHeader>
      <CardContent>
        <div
          className={cn(
            'text-2xl font-bold font-headline',
            variant === 'destructive' && 'text-destructive'
          )}
        >
          {value}
        </div>
      </CardContent>
    </Card>
  );
}
