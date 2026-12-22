"use client"

import * as React from "react"
import Link, { type LinkProps } from "next/link"
import { cva, type VariantProps } from "class-variance-authority"
import { MoveRight } from "lucide-react"

import {
  trackEvent,
  trackFreeResourceDownload,
  trackPaidResourceClick,
  type ResourceTrackingEvent,
} from "@/lib/analytics/ga4"
import { cn } from "@/lib/utils"

export const ctaLinkVariants = cva(
  "group inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all duration-300 ease-in-out outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
  {
    variants: {
      variant: {
        primary:
          "rounded-md border border-primary bg-primary px-6 py-2.5 text-base font-normal text-primary-foreground hover:border-primary hover:bg-brand-light hover:text-primary lg:py-3",
        secondary:
          "rounded-md border border-secondary bg-brand-light px-6 py-2.5 text-base font-normal text-primary hover:border-brand-light hover:bg-primary hover:text-brand-light lg:py-3",
        ghost:
          "gap-2 rounded-none border-b border-primary bg-transparent p-0 text-base font-semibold text-primary hover:text-foreground",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  }
)

export type CtaVariant = NonNullable<
  VariantProps<typeof ctaLinkVariants>["variant"]
>

export interface CtaItem {
  type: CtaVariant
  title: string
  slug: string
  isExternal?: boolean
  tracking?: ResourceTrackingEvent
}

interface CtaLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">,
    LinkProps,
    VariantProps<typeof ctaLinkVariants> {
  showArrow?: boolean
  isExternal?: boolean
  tracking?: ResourceTrackingEvent
}

export function CtaLink({
  className,
  variant = "primary",
  showArrow,
  isExternal,
  tracking,
  href,
  onClick,
  children,
  ...props
}: CtaLinkProps) {
  const shouldShowArrow = showArrow ?? variant === "ghost"
  const hrefString = typeof href === "string" ? href : ""
  const external = isExternal ?? /^https?:\/\//.test(hrefString)

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (tracking) {
      const targetUrl = tracking.destinationUrl || hrefString
      if (tracking.eventName === "paid_resource_click") {
        trackPaidResourceClick({
          resourceTitle: tracking.resourceTitle,
          destinationUrl: targetUrl,
          sourceLocation: tracking.sourceLocation,
        })
      } else if (tracking.eventName === "free_resource_download") {
        trackFreeResourceDownload({
          resourceTitle: tracking.resourceTitle,
          fileUrl: targetUrl,
          sourceLocation: tracking.sourceLocation,
        })
      } else {
        trackEvent("cta_click", {
          resource_title: tracking.resourceTitle,
          access_tier: tracking.accessTier,
          link_url: targetUrl,
          source_location: tracking.sourceLocation,
        })
      }
    }
    onClick?.(event)
  }

  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={handleClick}
      className={cn(ctaLinkVariants({ variant }), className)}
      {...props}
    >
      <span>{children}</span>
      {shouldShowArrow && (
        <MoveRight
          className="size-4 transition-transform duration-300 ease-in-out group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </Link>
  )
}
