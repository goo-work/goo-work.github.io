"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DesignSwitcher } from "@/components/DesignProvider";

export default function Header({ site }) {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="brand" href="/">
          <span className="brand-symbol" aria-hidden="true">✳</span>
          <span>{site.title}</span>
        </Link>
        <nav className="main-nav" aria-label="주 메뉴">
          {site.nav.map((item) => {
            const isActive = item.url === "/" ? pathname === "/" : pathname?.startsWith(item.url);
            return (
              <Link
                key={item.url}
                href={item.url}
                className={isActive ? "active" : undefined}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <DesignSwitcher />
      </div>
    </header>
  );
}
