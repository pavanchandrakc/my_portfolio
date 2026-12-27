import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "border border-[#E9E8F8]/30 bg-gradient-to-br from-[#E9E8F8] via-[#B8D0F4] to-[#8DB9F0] text-[#080B14] shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_10px_24px_rgba(141,185,240,0.26)] hover:brightness-[1.04]",
        outline:
          "border border-[#E9E8F8]/18 bg-gradient-to-br from-[#E9E8F8]/[0.08] to-[#8DB9F0]/[0.03] backdrop-blur-md text-[#E9E8F8] shadow-[inset_0_1px_0_rgba(233,232,248,0.08)] hover:border-[#8DB9F0]/60 hover:from-[#8DB9F0]/16 hover:to-[#E9E8F8]/[0.05]",
        ghost:
          "text-muted-foreground hover:text-[#E9E8F8] hover:bg-[#E9E8F8]/10",
        secondary:
          "bg-secondary text-[#E9E8F8] hover:bg-secondary/80",
      },
      size: {
        default: "h-10 px-5 py-2.5",
        sm: "h-8 rounded-lg px-3 text-xs",
        lg: "h-11 rounded-xl px-6 text-base",
        icon: "h-10 w-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
