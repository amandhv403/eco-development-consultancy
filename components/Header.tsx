"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav } from "@/lib/nav";
import { Logo } from "./Logo";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    setOpen(false);
    setExpanded(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-offwhite">
      <div className="mx-auto flex h-[76px] max-w-site items-center justify-between px-5 md:px-8">
        <Logo />

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden items-center gap-1 xl:flex">
          {mainNav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 px-3.5 py-2 text-[0.88rem] font-semibold tracking-wide transition-colors hover:text-moss ${
                    active ? "text-moss" : "text-forest"
                  }`}
                >
                  {item.label}
                  {item.children && (
                    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden className="opacity-60">
                      <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  )}
                  {active && <span className="absolute inset-x-3.5 -bottom-[1px] h-[2px] bg-moss" />}
                </Link>
                {item.children && (
                  <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul
                      className={`border border-forest/10 bg-offwhite p-2 shadow-xl ${
                        item.children.length > 8 ? "grid w-[560px] grid-cols-2" : "w-64"
                      }`}
                    >
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            className="block px-3 py-2.5 text-sm text-forest transition-colors hover:bg-beige"
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <Link href="/contact" className="btn bg-forest text-offwhite hover:-translate-y-0.5 hover:bg-moss hover:shadow-lg">
            Start Your Project
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center xl:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-4 w-6">
            <span className={`absolute left-0 top-0 h-[2px] w-6 bg-forest transition-all ${open ? "top-[7px] rotate-45" : ""}`} />
            <span className={`absolute left-0 top-[7px] h-[2px] w-6 bg-forest transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 top-[14px] h-[2px] w-6 bg-forest transition-all ${open ? "top-[7px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[76px] z-40 overflow-y-auto bg-offwhite xl:hidden">
          <nav aria-label="Mobile" className="mx-auto max-w-site px-5 pb-16 pt-4">
            <ul>
              {mainNav.map((item) => (
                <li key={item.href} className="border-b border-forest/10">
                  {item.children ? (
                    <>
                      <div className="flex items-center justify-between">
                        <Link href={item.href} className="block flex-1 py-4 font-serif text-2xl text-forest">
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          className="flex h-11 w-11 items-center justify-center text-forest"
                          aria-label={`Toggle ${item.label} links`}
                          aria-expanded={expanded === item.href}
                          onClick={() => setExpanded(expanded === item.href ? null : item.href)}
                        >
                          <span className={`text-2xl transition-transform ${expanded === item.href ? "rotate-45" : ""}`}>+</span>
                        </button>
                      </div>
                      {expanded === item.href && (
                        <ul className="pb-4 pl-2">
                          {item.children.map((c) => (
                            <li key={c.href}>
                              <Link href={c.href} className="block py-2.5 text-[0.95rem] text-forest/80">
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link href={item.href} className="block py-4 font-serif text-2xl text-forest">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <Link href="/contact" className="btn mt-8 w-full bg-forest text-offwhite">
              Start Your Project
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
