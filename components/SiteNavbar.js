import Image from "next/image";
import Link from "next/link";

const navigationItems = [
  { label: "Minecraft", href: "/?edition=bedrock" },
  { label: "Roblox", href: "/roblox" },
];

export default function SiteNavbar() {
  return (
    <nav className="font-navbar sticky top-0 z-50 border-b border-white/10 bg-[#131313] px-4 py-3 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl items-center gap-4">
        <Link href="/" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full" aria-label="Home">
          <Image src="/logo_withouttext.png" alt="" width={34} height={34} priority className="rounded-full"/>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navigationItems.map((item) => (
            <Link key={item.label} href={item.href} className="rounded-full px-4 py-3 text-sm font-bold tracking-tight text-zinc-200 transition hover:bg-neutral-900 hover:text-white">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="ml-auto flex h-12 min-w-0 flex-1 items-center rounded-full bg-neutral-900 px-5 ring-1 ring-white/10 md:max-w-xs">
          <input type="search" placeholder="Search mods or games" className="w-full bg-transparent text-sm font-semibold tracking-tight text-white outline-none placeholder:text-zinc-600"/>
        </div>
      </div>
    </nav>
  );
}
