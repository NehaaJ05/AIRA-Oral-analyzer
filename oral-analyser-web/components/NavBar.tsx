"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { logout } from "@/lib/auth";

const LINKS = [
  { href: "/home", label: "Home" },
  { href: "/capture", label: "Capture" },
  { href: "/update-details", label: "Update details" },
  { href: "/doctor", label: "Consult a doctor" },
  { href: "/hospitals", label: "Nearest hospital" },
];

export default function NavBar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav className="nav">
      {LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={pathname?.startsWith(link.href) ? "active" : ""}
        >
          {link.label}
        </Link>
      ))}
      <a
        onClick={() => {
          logout();
          router.replace("/login");
        }}
      >
        Log out
      </a>
    </nav>
  );
}
