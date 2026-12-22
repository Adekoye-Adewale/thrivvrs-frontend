import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

export const typographyVariants = cva("text-foreground", {
  variants: {
    variant: {
      h1: "font-heading scroll-m-20 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl",
      h2: "font-heading scroll-m-20 text-3xl font-semibold tracking-tight sm:text-4xl",
      h3: "font-heading scroll-m-20 text-2xl font-semibold tracking-tight sm:text-3xl",
      h4: "font-heading scroll-m-20 text-xl font-semibold tracking-tight sm:text-2xl",
      p: "font-sans text-base leading-7 text-foreground/90",
    },
  },
  defaultVariants: {
    variant: "p",
  },
})

type HeadingProps = React.HTMLAttributes<HTMLHeadingElement> &
  VariantProps<typeof typographyVariants>

type ParagraphProps = React.HTMLAttributes<HTMLParagraphElement> &
  VariantProps<typeof typographyVariants>

export function H1({ className, ...props }: HeadingProps) {
  return (
    <h1
      className={cn(typographyVariants({ variant: "h1" }), className)}
      {...props}
    />
  )
}

export function H2({ className, ...props }: HeadingProps) {
  return (
    <h2
      className={cn(typographyVariants({ variant: "h2" }), className)}
      {...props}
    />
  )
}

export function H3({ className, ...props }: HeadingProps) {
  return (
    <h3
      className={cn(typographyVariants({ variant: "h3" }), className)}
      {...props}
    />
  )
}

export function H4({ className, ...props }: HeadingProps) {
  return (
    <h4
      className={cn(typographyVariants({ variant: "h4" }), className)}
      {...props}
    />
  )
}

export function P({ className, ...props }: ParagraphProps) {
  return (
    <p
      className={cn(typographyVariants({ variant: "p" }), className)}
      {...props}
    />
  )
}

export { P as Paragraph }
