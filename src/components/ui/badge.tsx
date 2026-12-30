import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-normal tracking-wide transition-colors",
  {
    variants: {
      variant: {
        default: "border-[#f5f3ee]/12 bg-[#f5f3ee]/[0.04] text-[#f5f3ee]",
        secondary: "border-[#f5f3ee]/8 bg-[#0d0d0d] text-[#a8a39c]",
        outline: "border-[#f5f3ee]/14 bg-transparent text-[#a8a39c]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge };
