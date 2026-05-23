import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import AdsterraBanner from "../components/AdsterraBanner";
import SiteNavbar from "../components/SiteNavbar";
import { readPublishedModRecords } from "./modCatalog";

function normalizeEdition(value) {
  if (value === "java" || value === "bedrock") {
    return value;
  }

  return "bedrock";
}

function formatEditionName(edition) {
  return edition === "java" ? "Java Edition" : "Bedrock Edition";
}

export default async function HomePage({ searchParams }) {
  const query = await searchParams;
  const selectedEdition = normalizeEdition(query?.edition);
  const packs = await readPublishedModRecords(selectedEdition);
  const directoryBannerKey = process.env.ADSTERRA_BANNER_728X90;

  return (
    <>
      <SiteNavbar />
      <main className="min-h-screen bg-neutral-900 px-5 py-10 text-white sm:px-8">
        <section className="mx-auto w-full max-w-6xl min-w-0">
          <header className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-zinc-500">
              {formatEditionName(selectedEdition)}
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
              Minecraft packs
            </h1>
          </header>

          <div className="mb-10 hidden md:block">
            <AdsterraBanner adKey={directoryBannerKey} width={728} height={90} />
          </div>

          {packs.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {packs.map((pack) => (
                <Link key={`${pack.edition}-${pack.modId}`} href={`/${encodeURIComponent(pack.edition)}/${encodeURIComponent(pack.modId)}`} className="group overflow-hidden rounded-3xl bg-[#131313] transition hover:bg-[#1d1d1d] border hover:border-neutral-800 border-transparent">
                  {pack.images[0] ? (
                    <div className="relative aspect-video bg-neutral-900">
                      <Image src={pack.images[0].src} alt={pack.images[0].alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover"/>
                    </div>
                  ) : (
                    <div className="flex aspect-video items-center justify-center bg-neutral-900 text-sm font-medium text-zinc-600">
                      not-given
                    </div>
                  )}

                  <div className="min-w-0 p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                          {pack.edition}
                        </p>
                        <h2 className="mt-4 break-words text-2xl font-semibold tracking-tight text-white">
                          {pack.name}
                        </h2>
                      </div>
                    </div>
                    <p className="mt-2 text-sm text-zinc-400">
                      {pack.semiDescription}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-lg font-medium text-zinc-500">no packs</p>
          )}
        </section>
      </main>
    </>
  );
}
