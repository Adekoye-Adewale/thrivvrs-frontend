"use client"

import { useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronDown, Menu as MenuIcon, X } from "lucide-react"
import { mainmenu } from "@/constant/siteMenu"
import { cn } from "@/lib/utils"
import Logo from "./logo"
import MobileMenu, { type MenuItem } from "./mobileMenu"

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDesktopMenu, setActiveDesktopMenu] = useState<string | null>(
    null
  )

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
        <div className="flex items-center justify-between gap-5 p-5">
            <Link href="/" aria-label="Thrivvrs Home" className="max-w-25 shrink-0">
                <Logo />
            </Link>

            {/* Desktop Navigation */}
            <nav
                aria-label="Main navigation"
                className="hidden items-center gap-6 lg:flex"
            >
                {(mainmenu as MenuItem[]).map((item) => {
                    const hasSubMenu = Boolean(item.subMenu?.length)
                    const isOpen = activeDesktopMenu === item.label

                    if (!hasSubMenu) {
                        return (
                            <Link
                                key={item.label}
                                href={item.slug}
                                className="text-base font-medium text-foreground/85 transition-colors hover:text-foreground"
                            >
                                {item.label}
                            </Link>
                        )
                    }

                    return (
                        <div
                            key={item.label}
                            className="relative"
                            onMouseEnter={() => setActiveDesktopMenu(item.label)}
                            onMouseLeave={() => setActiveDesktopMenu(null)}
                        >
                            <button
                                type="button"
                                aria-expanded={isOpen}
                                onClick={() =>
                                    setActiveDesktopMenu(isOpen ? null : item.label)
                                }
                                className="flex items-center gap-1 text-base font-medium text-foreground/85 transition-colors hover:text-foreground cursor-pointer"
                            >
                            <span>{item.label}</span>
                            <ChevronDown
                                className={cn(
                                "size-4 transition-transform duration-200",
                                isOpen && "rotate-180"
                                )}
                            />
                            </button>

                            <AnimatePresence>
                                {isOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                                        transition={{ duration: 0.18, ease: "easeOut" }}
                                        className="absolute left-0 top-full pt-2"
                                    >
                                        <div className="min-w-52 rounded-lg border border-border bg-popover p-1.5 shadow-lg">
                                            {item.subMenu?.map((sub) => (
                                                <Link
                                                    key={sub.label}
                                                    href={sub.slug}
                                                    onClick={() => setActiveDesktopMenu(null)}
                                                    className="block rounded-md px-3 py-2 text-base text-popover-foreground/85 transition-colors hover:bg-accent hover:text-accent-foreground"
                                                >
                                                    {sub.label}
                                                </Link>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    )
                })}
            </nav>

            {/* Mobile Menu Trigger */}
            <button
                type="button"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((prev) => !prev)}
                className="inline-flex cursor-pointer items-center justify-center rounded-md p-2 text-foreground/85 transition-colors hover:bg-accent hover:text-foreground lg:hidden"
            >
            {mobileOpen ? (
                <X className="size-6" />
            ) : (
                <MenuIcon className="size-6" />
            )}
            </button>
        </div>

        {/* Full-Screen Mobile Navigation */}
        <MobileMenu
            isOpen={mobileOpen}
            onClose={() => setMobileOpen(false)}
            items={mainmenu as MenuItem[]}
        />
    </header>
  )
}
