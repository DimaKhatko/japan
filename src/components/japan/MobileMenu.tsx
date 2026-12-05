import type { MouseEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";

type MobileMenuProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  links: readonly { href: string; label: string }[];
  onLinkClick: (event: MouseEvent<HTMLAnchorElement>, href: string) => void;
  onCloseAutoFocus: (event: Event) => void;
};

/**
 * Mobile menu sheet (Radix Dialog: focus trap, Escape, scroll lock). Lazy-loaded by Header
 * on the first burger tap, so Radix stays out of the initial JS; its content is never in
 * the prerendered HTML anyway (closed portal).
 */
export default function MobileMenu({
  open,
  onOpenChange,
  links,
  onLinkClick,
  onCloseAutoFocus,
}: MobileMenuProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-ink/55 motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0 motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0 xl:hidden" />
        <Dialog.Content
          aria-describedby={undefined}
          onCloseAutoFocus={onCloseAutoFocus}
          className="fixed inset-y-0 right-0 z-[60] flex w-[min(100%,360px)] flex-col gap-6 overflow-y-auto border-l border-ink bg-paper px-5 pt-2.5 pb-8 motion-safe:duration-200 motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:slide-out-to-right motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:slide-in-from-right xl:hidden"
        >
          <div className="flex min-h-11 items-center justify-between gap-3">
            <Dialog.Title className="m-0 font-mono text-xs font-normal tracking-[0.16em] text-muted uppercase">
              <span lang="ja" className="font-jp">
                目次
              </span>{" "}
              · Меню
            </Dialog.Title>
            <Dialog.Close
              type="button"
              aria-label="Закрити меню"
              className="grid size-11 cursor-pointer place-items-center border border-ink bg-paper"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path
                  d="M2 2l14 14M16 2L2 16"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  fill="none"
                />
              </svg>
            </Dialog.Close>
          </div>

          <nav aria-label="Розділи сторінки">
            <ul className="m-0 list-none border-t border-ink p-0">
              {links.map((link, i) => (
                <li key={link.href} className="border-b border-gridline">
                  <a
                    href={link.href}
                    onClick={(event) => onLinkClick(event, link.href)}
                    className="flex min-h-14 items-baseline gap-4 py-4 text-ink no-underline"
                  >
                    <span className="font-mono text-xs text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[22px] leading-none font-extrabold tracking-[-0.01em]">
                      {link.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            className="ed-btn w-full"
            href="#form"
            onClick={(event) => onLinkClick(event, "#form")}
          >
            Залишити заявку
          </a>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
