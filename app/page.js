import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import AdsterraBanner from "../components/AdsterraBanner";
import PackTypeSelect from "../components/PackTypeSelect";
import SiteNavbar from "../components/SiteNavbar";
import { readPublishedModRecords } from "./modCatalog";

function normalizeEdition(value) {
  if (value === "roblox" || value === "bedrock") {
    return value;
  }

  return "bedrock";
}

function formatEditionName(edition) {
  return edition === "roblox" ? "Roblox" : "Minecraft";
}

function normalizeSearch(value) {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

function normalizePackType(value) {
  if (value === "mods" || value === "maps" || value === "skins") {
    return value;
  }

  return "texture-packs";
}

export default async function HomePage({ searchParams }) {
  const query = await searchParams;
  const selectedEdition = normalizeEdition(query?.edition);
  const searchQuery = normalizeSearch(query?.q);
  const selectedType = normalizePackType(query?.type);
  const packs = await readPublishedModRecords(selectedEdition);
  const visiblePacks = searchQuery
    ? packs.filter((pack) =>
        `${pack.name} ${pack.semiDescription} ${pack.modId}`
          .toLowerCase()
          .includes(searchQuery),
      )
    : packs;
  const sideBannerKey = process.env.ADSTERRA_BANNER_160X600;

  return (
    <>
      <SiteNavbar searchQuery={query?.q || ""} />
      <main className="min-h-screen bg-neutral-900 px-5 py-10 text-white sm:px-8">
        <section className="mx-auto grid w-full max-w-[96rem] gap-8 xl:grid-cols-[10rem_minmax(0,72rem)_10rem]">
          <aside className="hidden xl:block">
            <AdsterraBanner adKey={sideBannerKey} width={160} height={600} />
          </aside>

          <div className="min-w-0">
            <header className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-zinc-500">
                  {formatEditionName(selectedEdition)}
                </p>
                <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
                  Minecraft packs
                </h1>
              </div>
              <PackTypeSelect selectedType={selectedType} />
            </header>

            {visiblePacks.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {visiblePacks.map((pack) => (
                  <Link key={`${pack.edition}-${pack.modId}`} href={`/${encodeURIComponent(pack.edition)}/${encodeURIComponent(pack.modId)}`} className="group overflow-hidden rounded-3xl bg-[#131313] transition hover:bg-[#1d1d1d]">
                    {pack.images[0] ? (
                      <div className="relative aspect-video bg-neutral-900">
                        <Image src={pack.images[0].src} alt={pack.images[0].alt} fill sizes="(min-width: 1280px) 24rem, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover"/>
                      </div>
                    ) : (
                      <div className="flex aspect-video items-center justify-center bg-neutral-900 text-sm font-medium text-zinc-600">
                        not-given
                      </div>
                    )}

                    <div className="p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                            {pack.edition}
                          </p>
                          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white">
                            {pack.name}
                          </h2>
                        </div>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white">
                          <ArrowUpRight size={18} strokeWidth={2.25} aria-hidden="true" />
                        </span>
                      </div>
                      <p className="mt-8 line-clamp-3 text-sm leading-6 text-zinc-500">
                        {pack.semiDescription}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-lg font-medium text-zinc-500">no packs</p>
            )}
          </div>

          <aside className="hidden xl:block">
            <AdsterraBanner adKey={sideBannerKey} width={160} height={600} />
          </aside>
        </section>
      </main>
    </>
  );
}
