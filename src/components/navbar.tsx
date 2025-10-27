"use client";

import * as React from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetHeader,
  SheetTitle,
} from "@/components";
import { Brand } from "@/components";
import { ThemeToggle } from "./theme-toggle";

const NAV_ITEMS = [
  { href: "#feature", label: "Fitur" },
  { href: "#how-it-works", label: "Cara Kerja" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar({ ...props }: React.ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={cn(
        "fixed top-0 left-0 w-full z-50",
        "backdrop-blur-md backdrop-saturate-150",
        "bg-white/70 dark:bg-neutral-900/40",
        "supports-[backdrop-filter:blur(0px)]:bg-white/50 supports-[backdrop-filter:blur(0px)]:dark:bg-neutral-900/30",
        "border-b border-black/5 dark:border-white/10",
        props.className,
      )}
    >
      <div className="px-4 md:px-8 w-full h-14 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-end gap-3">
          <Brand size={28} className="dark:invert" />
          <span className="font-bold">JobAlert</span>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          <nav className="text-primary/70 flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <Button size="sm" asChild>
            <Link
              href="https://t.me/jobalert0_bot"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Started
            </Link>
          </Button>
          <ThemeToggle />
        </div>

        {/* Mobile: hamburger + drawer */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Buka menu</span>
              </Button>
            </SheetTrigger>

            {/* Sidebar dari kanan */}
            <SheetContent side="right" className="w-[280px] sm:w-[320px] p-0">
              <SheetHeader className="px-4 py-3 border-b">
                <SheetTitle className="flex items-center gap-2">
                  <Brand size={22} className="dark:invert" />
                  <span>JobAlert</span>
                </SheetTitle>
              </SheetHeader>

              <nav className="flex flex-col p-2">
                {NAV_ITEMS.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      className="px-4 py-3 text-base text-foreground/80 hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}

                <div className="p-2 mt-2">
                  <SheetClose asChild>
                    <Button className="w-full">Get Started</Button>
                  </SheetClose>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </div>
  );
}
