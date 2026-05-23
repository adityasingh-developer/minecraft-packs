import Link from "next/link";
import { ArrowUpRight, ChevronLeft } from "lucide-react";
import { notFound } from "next/navigation";
import AdsterraBanner from "../../../components/AdsterraBanner";
import DownloadGate from "../../../components/DownloadGate";
import ImageSlider from "../../../components/ImageSlider";
import { formatFileSize, readModRecord } from "../../modCatalog";
import SiteNavbar from "../../../components/SiteNavbar";

export default async function ModReleasePage({ params }) {
  const routeParams = await params;
  const pack = await readModRecord(routeParams.edition, routeParams.modId);
  const headerBannerKey = process.env.ADSTERRA_BANNER_728X90;
  const utilityBannerKey = process.env.ADSTERRA_BANNER_468x60;
  const sidebarBannerKey = process.env.ADSTERRA_BANNER_300x250;
  const smartlink = process.env.ADSTERRA_SMARTLINK;

  if (!pack) {
    notFound();
  }

  return (
    <>
      <SiteNavbar />
      <main className="min-h-screen bg-neutral-900 px-5 py-10 text-white sm:px-8">
        <section className="mx-auto grid w-full max-w-6xl min-w-0 gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <article className="min-w-0">
            {/* ================= ADSTERRA PRIMARY HEADER PLACEMENT ================= */}
            <header className="mb-8">
              <Link href={`/?edition=${pack.edition}`} className="mb-8 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#161616] text-white" aria-label="Back to packs">
                <ChevronLeft size={18} strokeWidth={2.25} aria-hidden="true" />
              </Link>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-zinc-500">
                {pack.edition}
              </p>
              <h1 className="mt-3 break-words text-4xl font-semibold tracking-tight text-white sm:text-6xl">
                {pack.name}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-500">
                {pack.semiDescription}
              </p>
            </header>

            <div className="mb-8 hidden md:block">
              <AdsterraBanner adKey={headerBannerKey} width={728} height={90} />
            </div>

            <section className="mb-8">
              <ImageSlider images={pack.images} />
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-xl font-semibold tracking-tight text-white">
                Description
              </h2>
              <div className="whitespace-pre-wrap text-sm leading-7 text-zinc-500">
                {pack.description}
              </div>
            </section>

            <section className="mb-10">
              <div className="mb-4 hidden sm:block">
                <AdsterraBanner adKey={utilityBannerKey} width={468} height={60} />
              </div>
            </section>
          </article>

          <aside className="min-w-0 space-y-6 lg:sticky lg:top-28 lg:self-start">

            <section>
              {pack.download ? (
                <DownloadGate
                  downloadHref={pack.download.downloadHref}
                  fileName={pack.download.fileName}
                  smartlink={smartlink}
                />
              ) : (
                <p className="text-sm text-zinc-500">not-given</p>
              )}
            </section>

            <section>
              <h2 className="mb-4 text-xl font-semibold tracking-tight text-white">
                File
              </h2>
              {pack.download ? (
                <div className="space-y-2 text-sm text-zinc-500">
                  <p className="break-words">{pack.download.fileName}</p>
                  <p>{formatFileSize(pack.download.fileSize)}</p>
                </div>
              ) : (
                <p className="text-sm text-zinc-500">not-given</p>
              )}
            </section>

            <section>
              <h2 className="mb-4 text-xl font-semibold tracking-tight text-white">
                Links
              </h2>
              {pack.links.length > 0 ? (
                <div className="flex flex-col">
                  {pack.links.map((link) => (
                    <a key={`${link.label}-${link.href}`} href={link.href} className="inline-flex min-h-8.5 items-center justify-between gap-3 rounded-full bg-[#161616] px-4 font-medium text-white" target="_blank" rel="noreferrer">
                      <span className="truncate">{link.label}</span>
                      <ArrowUpRight size={16} strokeWidth={2.25} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-zinc-500">not-given</p>
              )}
            </section>

            <section>
              <AdsterraBanner adKey={sidebarBannerKey} width={300} height={250} />
            </section>

            <Link
              href={`/?edition=${pack.edition}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition hover:text-white"
            >
              <ChevronLeft size={16} strokeWidth={2.25} aria-hidden="true" />
              Return to directory
            </Link>
          </aside>
        </section>
      </main>
    </>
  );
}
