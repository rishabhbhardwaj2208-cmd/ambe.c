import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-[3.75rem] items-center justify-center gap-2 rounded-button px-6 py-3 text-base font-semibold transition-all duration-normal ease-unicorn focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/20 disabled:pointer-events-none disabled:opacity-45 hover:-translate-y-0.5 active:translate-y-0",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white shadow-button hover:shadow-button-hover",
        secondary:
          "glass-card border border-white/55 bg-white/55 text-text-primary shadow-soft hover:bg-white/70 hover:shadow-card",
        ghost: "text-text-secondary hover:bg-black/[0.03] hover:text-text-primary",
      },
      size: {
        default: "min-h-[3.75rem] px-6",
        large: "min-h-[3.75rem] px-8 text-base",
        icon: "size-[3.75rem] p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Component = asChild ? Slot : "button";
    return <Component className={cn(buttonVariants({ variant, size }), className)} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { buttonVariants };
