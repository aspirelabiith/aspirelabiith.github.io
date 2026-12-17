import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronRight,
  GraduationCap,
  Home,
  User,
} from "lucide-react";
import { Logo } from "./logo";
import IITHLogo from "../public/horzlogolong.png";
import { NAV_ITEMS, SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants";

const ICONS = { Home, GraduationCap, User } as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border bg-muted/60 dark:bg-card">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-10 py-12 sm:py-16">
        <div className="grid gap-10 text-center sm:grid-cols-2 sm:text-left md:grid-cols-3 lg:gap-14">
          {/* Lab */}
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-3 sm:justify-start">
              <span className="h-10 w-10 shrink-0">
                <Logo />
              </span>
              <p className="font-serif text-2xl tracking-tight">
                {SITE_CONFIG.name}
              </p>
            </div>
            <p className="mx-auto max-w-xs text-sm leading-relaxed text-muted-foreground sm:mx-0">
              {SITE_CONFIG.fullName}
            </p>
            <p className="text-sm font-semibold">
              <a
                href="https://www.iith.ac.in"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                Indian Institute of Technology Hyderabad
              </a>
            </p>
            <div className="flex justify-center gap-2.5 sm:justify-start">
              {SOCIAL_LINKS.map((link) => {
                const Icon = ICONS[link.icon];
                return (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.name}
                    title={link.name}
                    className="group flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background transition-colors hover:border-primary hover:bg-primary"
                  >
                    <Icon className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary-foreground" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Pages */}
          <nav aria-label="Footer" className="hidden sm:block">
            <p className="mb-4 font-serif text-lg">Quick links</p>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.url}>
                  <Link
                    href={item.url}
                    className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-primary transition-transform group-hover:translate-x-0.5" />
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Get involved */}
          <div className="space-y-4">
            <p className="font-serif text-lg">Get involved</p>
            <p className="mx-auto max-w-xs text-sm leading-relaxed text-muted-foreground sm:mx-0">
              Join us in advancing robotics and AI research. Explore
              collaboration and research opportunities.
            </p>
            <Link
              href="/positions"
              className="group inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              View positions
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href="https://www.iith.ac.in"
              target="_blank"
              rel="noopener noreferrer"
              className="mx-auto mt-2 block w-fit rounded-lg dark:bg-white dark:px-2 dark:py-1 sm:mx-0"
            >
              <Image
                src={IITHLogo}
                alt="Indian Institute of Technology Hyderabad"
                sizes="220px"
                className="h-auto w-56"
              />
            </a>
            <address className="text-sm not-italic leading-relaxed text-muted-foreground">
              {SITE_CONFIG.address.line1}
              <br />
              {SITE_CONFIG.address.line2}
              <br />
              {SITE_CONFIG.address.line3}
              <br />
              {SITE_CONFIG.address.line4}
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-center text-xs text-muted-foreground sm:flex-row sm:text-left">
          <p>
            &copy; {currentYear}{" "}
            <span className="font-semibold text-foreground">
              {SITE_CONFIG.name}
            </span>
            . All rights reserved
            <span className="mx-2 text-border">|</span>
            <a
              href="https://www.freepik.com/icon/ai_4821724"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              Logo by Freepik
            </a>
            <span className="mx-2 text-border">|</span>
            Designed and maintained by{" "}
            <a
              href="https://ificiana.github.io"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              Arka
            </a>
          </p>
          <p>
            Inventing and Innovating in Technology for Humanity (IITH) –{" "}
            {SITE_CONFIG.institution}
          </p>
        </div>
      </div>
    </footer>
  );
}
