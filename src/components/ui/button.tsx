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
          "border border-white/20 bg-gradient-to-br from-[#bef264]/90 via-[#84cc16]/85 to-[#65a30d]/90 text-[#040608] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_10px_24px_rgba(132,204,22,0.22)] hover:brightness-[1.06]",
        outline:
          "border border-white/15 bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-md text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:border-[#a3e635]/50 hover:from-[#84cc16]/12 hover:to-white/[0.04]",
        ghost:
          "text-muted-foreground hover:text-white hover:bg-white/10",
        secondary:
          "bg-secondary text-white hover:bg-secondary/80",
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
