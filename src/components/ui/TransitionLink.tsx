"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ComponentProps } from "react";
import { canTransition, navigateWithCurtain } from "@/lib/transition";

/** A link to another page that travels under the curtain. */
export function TransitionLink({
  href,
  label,
  onNavigate,
  ...rest
}: Omit<ComponentProps<typeof Link>, "href"> & { href: string; label: string }) {
  const router = useRouter();
  const pathname = usePathname();
  return (
    <Link
      href={href}
      {...rest}
      onNavigate={(e) => {
        onNavigate?.(e);
        const target = new URL(href, window.location.href);
        if (target.pathname === pathname || !canTransition()) return;
        e.preventDefault();
        navigateWithCurtain(href, label, (h) => router.push(h));
      }}
    />
  );
}
