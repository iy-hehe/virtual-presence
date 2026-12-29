"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";

import { navItems } from "@/components/layout/nav-items";

export function SiteMobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      setOpen(false);
      if (restoreFocusRef.current) {
        triggerRef.current?.focus();
      }
      restoreFocusRef.current = true;
    };

    dialog.addEventListener("close", handleClose);

    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  const openMenu = () => {
    setOpen(true);
    dialogRef.current?.showModal();
  };

  const closeMenu = (restoreFocus: boolean) => {
    restoreFocusRef.current = restoreFocus;
    dialogRef.current?.close();
  };

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) {
      closeMenu(true);
    }
  };

  const handleDialogKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "Tab") return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const focusable = dialog.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])',
    );
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const handleMenuLink = (href: string) => {
    closeMenu(false);
    const target = document.querySelector<HTMLElement>(href);
    if (target) {
      target.focus({ preventScroll: true });
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={openMenu}
        aria-label="Buka menu navigasi"
        aria-haspopup="dialog"
        aria-expanded={open}
        className="inline-flex min-h-12 items-center gap-2.5 rounded-[56px] border border-line-strong bg-white px-4 text-[15px] leading-none font-semibold text-ink transition-colors duration-200 hover:border-ink hover:bg-surface active:bg-surface"
      >
        <span aria-hidden="true" className="flex w-4 flex-col gap-[5px]">
          <span className="block h-px w-full bg-current" />
          <span className="block h-px w-full bg-current" />
        </span>
        Menu
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="mobile-menu-title"
        onClick={handleBackdropClick}
        onKeyDown={handleDialogKeyDown}
        className="site-nav-dialog fixed inset-0 z-50 m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-ink"
      >
        <div className="ml-auto flex h-full w-[min(92vw,25rem)] flex-col overflow-y-auto bg-white px-5 py-5 sm:px-8 sm:py-6">
          <div className="flex items-center justify-between gap-4 border-b border-line pb-5">
            <p
              id="mobile-menu-title"
              className="text-[20px] leading-[1.3] font-semibold tracking-[-0.02em] text-ink"
            >
              Menu
            </p>
            <button
              type="button"
              onClick={() => closeMenu(true)}
              className="inline-flex min-h-12 items-center rounded-[56px] border border-line-strong bg-white px-4 text-[15px] leading-none font-semibold text-ink transition-colors duration-200 hover:border-ink hover:bg-surface active:bg-surface"
            >
              Tutup
            </button>
          </div>

          <nav aria-label="Navigasi seluler" className="mt-4">
            <ul>
              {navItems.map((item) => (
                <li key={item.href} className="border-b border-line">
                  <a
                    href={item.href}
                    onClick={() => handleMenuLink(item.href)}
                    className="flex min-h-16 items-center justify-between gap-4 py-3 text-[20px] leading-[1.3] font-medium tracking-[-0.02em] text-ink underline decoration-transparent underline-offset-[6px] transition-colors duration-200 hover:decoration-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </dialog>
    </>
  );
}
