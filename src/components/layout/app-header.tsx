import { type LucideIcon } from 'lucide-react';

interface AppHeaderProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  children?: React.ReactNode;
}

export default function AppHeader({
  title,
  description,
  icon: Icon,
  children,
}: AppHeaderProps) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex items-center gap-3">
          {Icon && <Icon className="h-8 w-8 text-primary" />}
          <h1 className="text-3xl font-bold font-headline text-primary">
            {title}
          </h1>
        </div>
        {description && (
          <p className="mt-1 text-muted-foreground">{description}</p>
        )}
      </div>
      <div className="flex items-center gap-4">
         {children && <div className="shrink-0">{children}</div>}
      </div>
    </div>
  );
}
