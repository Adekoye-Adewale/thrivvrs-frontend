"use client"

import { useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronDown, X } from "lucide-react"

import { cn } from "@/lib/utils"
import Logo from "./logo"

export interface SubMenuItem {
  label: string
  slug: string
}

export interface MenuItem {
  label: string
  slug: string
  subMenu?: SubMenuItem[]
}

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
  items: MenuItem[]
}

export default function MobileMenu({
  isOpen,
  onClose,
  items,
}: MobileMenuProps) {
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null)

  const handleClose = () => {
    setOpenSubmenu(null)
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.24, ease: "easeOut" }}
          className="fixed inset-0 z-50 flex h-dvh w-full flex-col bg-background lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-border/60 p-5">
            <Link
              href="/"
              aria-label="Thrivvrs Home"
              onClick={handleClose}
              className="max-w-25 shrink-0"
            >
              <Logo />
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              onClick={handleClose}
              className="inline-flex cursor-pointer items-center justify-center rounded-md p-2 text-foreground/85 transition-colors hover:bg-accent hover:text-foreground"
            >
              <X className="size-6" />
            </button>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="flex-1 overflow-y-auto p-5"
          >
            <ul className="flex flex-col gap-2">
              {items.map((item, index) => {
                const hasSubMenu = Boolean(item.subMenu?.length)
                const isSubOpen = openSubmenu === item.label

                return (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.2,
                      delay: index * 0.04,
                      ease: "easeOut",
                    }}
                    className="border-b border-border/40 pb-2"
                  >
                    {!hasSubMenu ? (
                      <Link
                        href={item.slug}
                        onClick={handleClose}
                        className="block py-3 text-lg font-medium text-foreground transition-colors hover:text-primary"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <div>
                        <button
                          type="button"
                          aria-expanded={isSubOpen}
                          onClick={() =>
                            setOpenSubmenu(isSubOpen ? null : item.label)
                          }
                          className="flex w-full items-center justify-between py-3 text-left text-lg font-medium text-foreground transition-colors hover:text-primary"
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={cn(
                              "size-5 transition-transform duration-200",
                              isSubOpen && "rotate-180"
                            )}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isSubOpen && (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{
                                duration: 0.2,
                                ease: "easeInOut",
                              }}
                              className="overflow-hidden pl-4"
                            >
                              {item.subMenu?.map((sub) => (
                                <li key={sub.label}>
                                  <Link
                                    href={sub.slug}
                                    onClick={handleClose}
                                    className="block py-2.5 text-base text-foreground/80 transition-colors hover:text-foreground"
                                  >
                                    {sub.label}
                                  </Link>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </div>
                    )}
                  </motion.li>
                )
              })}
            </ul>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
