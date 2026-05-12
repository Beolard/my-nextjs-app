import * as React from "react";
import { cn } from "@/lib/utils"; // If you don't have this, I'll show a fix below

// ✅ This allows className and all normal div props
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn("rounded-xl border bg-white text-gray-900 shadow-sm", className)}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }: CardProps) {
  return (
    <div className={cn("p-6", className)} {...props} />
  );
}
