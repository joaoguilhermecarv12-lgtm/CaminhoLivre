"use client";

import { useState } from "react";
import styles from "./InstitutionalNav.module.css";
import Link from "next/link";
import { ArrowLeft, Menu, X } from "lucide-react";
import { AppearanceControls } from "@/components/AppearanceControls";
import { CHAPTER_NAV_ITEMS } from "./data";

export function InstitutionalNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b border-white/12 bg-[#030303]/85 backdrop-blur-md ${styles.header}`}>
      <div className={`mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 md:px-10 ${styles.bar}`}>
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2.5 text-white no-underline focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 36 36"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect
                width="36"
                height="36"
                rx="10"
                fill="rgba(255, 255, 255, 0.12)"
              />
              <path
                d="M9 24V15C9 12.2386 11.2386 10 14 10H19M14 21L18.5 25L27 14"
                stroke="currentColor"
                strokeWidth="2.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span
              className="truncate text-[11px] uppercase tracking-[0.24em] text-white/90"
              style={{ fontFamily: "var(--font-space-mono), monospace" }}
            >
              Caminho Livre
            </span>
          </Link>
        </div>

        <nav
          aria-label="Navegação rápida entre capítulos"
          className={`hidden lg:flex items-center gap-1 ${styles.quickNav}`}
        >
          {CHAPTER_NAV_ITEMS.slice(0, 5).map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="inline-flex min-h-[44px] items-center px-3 text-xs text-white/75 no-underline transition-colors hover:text-white focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <AppearanceControls />
          <Link
            href="/"
            className="hidden sm:inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 bg-white/5 px-4 text-xs font-bold text-white no-underline transition-colors hover:border-white/60 hover:bg-white/12 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Voltar para o início
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="institucional-menu-capitulos"
            aria-label={menuOpen ? "Fechar menu de capítulos" : "Abrir menu de capítulos"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white transition-colors hover:border-white/60 hover:bg-white/12 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="institucional-menu-capitulos"
          aria-label="Índice completo dos capítulos"
          className={`border-t border-white/12 bg-[#060606]/95 px-5 py-5 md:px-10 ${styles.menu}`}
        >
          <div className="mx-auto max-w-[1440px]">
            <div className="mb-4 flex items-center justify-between gap-4 sm:hidden">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 bg-white/5 px-4 text-xs font-bold text-white no-underline"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                Voltar para o início
              </Link>
            </div>
            <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2 md:grid-cols-4">
              {CHAPTER_NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[44px] items-center gap-3 rounded-lg px-3 text-sm text-white/80 no-underline transition-colors hover:bg-white/8 hover:text-white focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span
                      className="text-[11px] text-white/55"
                      style={{ fontFamily: "var(--font-space-mono), monospace" }}
                    >
                      {item.number}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
