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
      target.setAttribute("tabindex", "-1");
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
        className="inline-flex min-h-12 items-center rounded-md bg-overlay px-4 text-[16px] leading-[1.34] font-medium text-white transition-colors duration-200 hover:bg-white/20 active:bg-white/25"
      >
        Menu
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="mobile-menu-title"
        onClick={handleBackdropClick}
        onKeyDown={handleDialogKeyDown}
        className="site-nav-dialog fixed inset-0 z-50 m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-white"
      >
        <div className="ml-auto flex h-full w-[min(92vw,26rem)] flex-col overflow-y-auto bg-night px-6 py-6 sm:px-8">
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-6">
            <p
              id="mobile-menu-title"
              className="text-[20px] leading-[1.3] font-medium text-white"
            >
              Menu
            </p>
            <button
              type="button"
              onClick={() => closeMenu(true)}
              className="inline-flex min-h-11 items-center rounded-md bg-overlay px-4 text-[16px] leading-[1.34] font-medium text-white transition-colors duration-200 hover:bg-white/20 active:bg-white/25"
            >
              Tutup
            </button>
          </div>

          <nav aria-label="Navigasi seluler" className="mt-8">
            <ul className="space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => handleMenuLink(item.href)}
                    className="flex min-h-14 items-center rounded-md bg-overlay px-5 text-[20px] leading-[1.3] font-medium text-white transition-colors duration-200 hover:bg-white/20 hover:text-teal active:text-teal"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <p className="mt-auto border-t border-white/10 pt-6 text-[16px] leading-[1.34] text-white/65">
            Modul pertama mencatat presensi staf dengan verifikasi wajah.
            Keputusan kehadiran mengikuti backend.
          </p>
        </div>
      </dialog>
    </>
  );
}
