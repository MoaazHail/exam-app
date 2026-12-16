'use client';

import { ReactNode } from 'react';
import { CircleAlert, Info, TriangleAlert, LucideIcon } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog';
import { cn } from '@/shared/lib/utils/tailwind-cn';

export type ModalVariant = 'default' | 'info' | 'warning' | 'error';

// Icon and colors of each variant
const VARIANTS: Record<Exclude<ModalVariant, 'default'>, { icon: LucideIcon; accent: string; badge: string }> = {
  info: {
    icon: Info,
    accent: 'border-t-blue-600',
    badge: 'bg-blue-100 text-blue-600 ring-blue-50',
  },
  warning: {
    icon: TriangleAlert,
    accent: 'border-t-yellow-500',
    badge: 'bg-yellow-100 text-yellow-600 ring-yellow-50',
  },
  error: {
    icon: CircleAlert,
    accent: 'border-t-red-600',
    badge: 'bg-red-100 text-red-600 ring-red-50',
  },
};

interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: ReactNode;
  /** info (blue), warning (yellow) or error (red) add a matching icon and top accent */
  variant?: ModalVariant;
  children?: ReactNode;
  footer?: ReactNode;
  className?: string;
}

export default function Modal({
  open,
  onOpenChange,
  title,
  description,
  variant = 'default',
  children,
  footer,
  className,
}: ModalProps) {
  const style = variant === 'default' ? null : VARIANTS[variant];
  const Icon = style?.icon;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          // Leave a gutter on phones, square corners like the rest of the app
          'w-[calc(100%-2rem)] max-w-md gap-6 p-6 sm:p-8 rounded-none sm:rounded-none',
          style && ['border-t-4', style.accent],
          className
        )}
      >
        <DialogHeader className={cn('gap-2 space-y-0', style && 'items-center text-center sm:text-center')}>
          {Icon && style && (
            <span className={cn('mb-2 flex size-14 items-center justify-center rounded-full ring-8', style.badge)}>
              <Icon className="size-7" aria-hidden />
            </span>
          )}

          <DialogTitle className="text-xl leading-tight">{title}</DialogTitle>

          {description && (
            <DialogDescription className="text-sm leading-relaxed text-gray-500">{description}</DialogDescription>
          )}
        </DialogHeader>

        {children}

        {footer && <DialogFooter className="gap-3 sm:space-x-0">{footer}</DialogFooter>}
      </DialogContent>
    </Dialog>
  );
}
