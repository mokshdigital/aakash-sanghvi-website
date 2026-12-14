import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BreadcrumbSchema, CaseStudySchema } from '@/components/JsonLd';

const title = 'Svaara Ops';
const description = 'How I took Svaara from staff timesheets to a system for receiving stock, selling it retail or wholesale, and closing the day.';
const slug = 'svaara-ops';
const wholesale = '/images/svaara-ops/wholesale-checkout.png';
const daily = '/images/svaara-ops/daily-sales-and-cash.png';

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: '/projects/svaara-ops' },
    openGraph: { title, description, url: '/projects/svaara-ops', type: 'article', images: [wholesale] },
};

function CaseImage({ src, width, height, alt, caption }: { src: string; width: number; height: number; alt: string; caption: string }) {
    return (
        <figure className="mt-6">
            <a href={src} className="block overflow-hidden rounded-xl border border-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4" aria-label={alt + ' Open full-size image.'}>
                <Image src={src} width={width} height={height} sizes="(max-width: 1024px) 100vw, 960px" alt={alt} className="h-auto w-full" />
            </a>
            <figcaption className="mt-3 text-sm leading-relaxed text-zinc-400">{caption} Select the image to view it full size.</figcaption>
        </figure>
    );
}

export default function SvaaraOpsPage() {
    return (
        <main data-theme="dark" className="min-h-screen bg-zinc-950 px-6 pb-24 pt-28 text-zinc-100 sm:px-10 md:pt-36">
            <CaseStudySchema title={title} slug={slug} description={description} datePublished="2026-12-13" skills={['Product Leadership', 'Retail Operations', 'Inventory Management']} image={wholesale} />
            <BreadcrumbSchema items={[{ name: 'Home', url: '/' }, { name: 'Projects', url: '/projects' }, { name: title, url: '/projects/svaara-ops' }]} />
            <article className="mx-auto max-w-5xl space-y-14 md:space-y-16">
                <header>
                    <Link href="/projects" className="mb-8 inline-block text-sm text-zinc-400 hover:text-white">← Selected Projects</Link>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-200">Product Lead · Retail and wholesale operations</p>
                    <h1 className="mt-3 text-5xl font-black tracking-tight sm:text-7xl">Svaara Ops</h1>
                    <p className="mt-5 max-w-3xl text-lg leading-relaxed text-zinc-300 md:text-xl">I started with staff timesheets, then expanded Svaara’s portal into a system for running a clothing business across locations. The same stock can sell at retail or wholesale, but wholesale buyers may pay a different rate if they pick individual pieces instead of taking an assortment.</p>
                </header>

                <section className="border-t border-white/15 pt-8" aria-labelledby="stock-to-checkout">
                    <h2 id="stock-to-checkout" className="text-3xl font-bold tracking-tight">From stock to checkout</h2>
                    <p className="mt-4 max-w-3xl leading-relaxed text-zinc-300">Stock is received at a per-piece cost and can move between locations without being counted as a sale. At checkout, staff choose the rate that matches how the customer buys. If one option has no price, it stays unavailable instead of being added as free.</p>
                    <CaseImage src={wholesale} width={1600} height={807} alt="Svaara Ops product picker and wholesale checkout showing separate handpicked and assortment rates" caption="Demo data: A fictional buyer handpicks 12 knit tops and takes 8 assorted jeans. The cart applies the two rates and totals the order at ₹6,480." />
                </section>

                <section className="border-t border-white/15 pt-8" aria-labelledby="daily-close">
                    <h2 id="daily-close" className="text-3xl font-bold tracking-tight">From checkout to the daily close</h2>
                    <p className="mt-4 max-w-3xl leading-relaxed text-zinc-300">The owner can see retail and wholesale sales separately, then switch to Payments to see how money was recorded. In this example, the same ₹6,480 wholesale cash sale and a ₹2,520 retail UPI sale make up ₹9,000 in recorded receipts for the day.</p>
                    <CaseImage src={daily} width={1600} height={897} alt="Svaara Ops daily sales summary and Payments views showing retail and wholesale sales, cash and UPI" caption="Demo data: The sales summary shows what sold. The Payments view shows how the shop recorded the money." />
                    <div className="mt-8 grid gap-6 md:grid-cols-2">
                        <div className="border-t border-white/15 pt-4">
                            <h3 className="text-lg font-semibold">Returns and stock</h3>
                            <p className="mt-2 leading-relaxed text-zinc-300">The original sale stays on record. Refunding the customer and putting pieces back into stock are separate decisions.</p>
                        </div>
                        <div className="border-t border-white/15 pt-4">
                            <h3 className="text-lg font-semibold">What shipped</h3>
                            <p className="mt-2 leading-relaxed text-zinc-300">The live portal covers receiving, transfers, retail and wholesale sales, returns, cash reports, staff logins, timesheets and payroll.</p>
                        </div>
                    </div>
                </section>
            </article>
        </main>
    );
}
