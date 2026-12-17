"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun, Menu } from "lucide-react";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import { Logo } from "./logo";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NAV_ITEMS, SITE_CONFIG } from "@/lib/constants";

const PAGES = NAV_ITEMS;

function isActive(pathname: string, url: string) {
  return pathname === url || pathname.startsWith(`${url}/`);
}

function ThemeToggle({ mounted }: { mounted: boolean }) {
  const { resolvedTheme, setTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
      className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:text-foreground transition-colors"
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
    >
      {mounted &&
        (dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />)}
    </button>
  );
}

export function Navigation() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- standard hydration-mount detection
  useEffect(() => setMounted(true), []);

  return (
    <header className="sticky top-0 z-40 border-b border-border/50 bg-card/80 shadow-lg backdrop-blur-xl">
      <nav className="mx-auto flex max-w-[88rem] items-center justify-between gap-6 px-5 sm:px-8 lg:px-10 py-3 sm:py-4">
        <Link href="/" className="flex items-center gap-3 min-w-0">
          <span className="h-8 w-8 shrink-0 sm:h-10 sm:w-10">
            <Logo />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight leading-none sm:text-2xl">
            {SITE_CONFIG.name}
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-2">
          <ul className="flex items-center gap-6 mr-2">
            {PAGES.map((item) => {
              const active =
                item.url === "/"
                  ? pathname === "/"
                  : isActive(pathname, item.url);
              return (
                <li key={item.url}>
                  <Link
                    href={item.url}
                    aria-current={active ? "page" : undefined}
                    className={`text-base font-medium transition-colors underline-offset-[0.45em] decoration-1 ${
                      active
                        ? "text-primary underline decoration-2 decoration-primary"
                        : "text-foreground/80 hover:text-foreground"
                    }`}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
          <ThemeToggle mounted={mounted} />
        </div>

        <div className="flex md:hidden items-center gap-1">
          <ThemeToggle mounted={mounted} />
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 bg-background">
              <SheetHeader>
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <SheetDescription className="sr-only">
                  Pages of the ASPIRE Lab website
                </SheetDescription>
              </SheetHeader>
              <ul className="mt-6 space-y-1 px-3">
                {NAV_ITEMS.map((item) => {
                  const active =
                    item.url === "/"
                      ? pathname === "/"
                      : isActive(pathname, item.url);
                  return (
                    <li key={item.url}>
                      <Link
                        href={item.url}
                        onClick={() => setMobileMenuOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`block rounded-lg px-4 py-3 text-[1.1875rem] font-medium transition-colors ${
                          active
                            ? "bg-primary/10 text-primary"
                            : "text-foreground/80 hover:bg-primary/5 hover:text-primary"
                        }`}
                      >
                        {item.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
