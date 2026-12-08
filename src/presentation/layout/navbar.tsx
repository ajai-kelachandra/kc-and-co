import Image from "next/image";
import Link from "next/link";
import { site } from "@/shared/config/site";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full">
      <nav
        aria-label="Main"
        className="flex h-20 items-center justify-center bg-white px-6 md:px-10"
      >
        <Link href="/" aria-label={site.name}>
          <Image src="/logo.png" alt={site.name} width={1918} height={491} priority className="h-9 w-auto" />
        </Link>
      </nav>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-full h-24 bg-linear-to-b from-white to-transparent" />
    </header>
  );
}
