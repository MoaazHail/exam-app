import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/shared/lib/utils/tailwind-cn';
import { LoaderCircle } from 'lucide-react';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium capitalize ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-blue-600 text-white hover:bg-blue-700',
        outline: 'border border-blue-600 bg-blue-50 hover:bg-blue-100 hover:text-gray-800',
        destructive: 'bg-red-600 text-white hover:bg-red-700',
        destructive_outline: 'border border-red-600 bg-red-50 text-red-600 hover:bg-red-100',
        secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        disabled: 'bg-gray-200 text-gray-500 cursor-not-allowed',
        link: 'text-primary underline-offset-4 hover:underline',
        icon: 'bg-transparent hover:bg-blue-50 text-blue-600 hover:text-blue-700 rounded-full',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3',
        lg: 'h-11 rounded-md px-8',
        icon: 'size-10 p-2',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  isPending?: boolean; 
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, isPending, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    if (isPending) {
    return (<div>
        <span className=" flex justify-center items-center gap-2">
          <LoaderCircle className=" size-4 animate-spin" />
        </span>
        <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} disabled {...props} />;
      </div>)
    }else{
        return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
    }
    
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
