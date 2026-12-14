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
        <figure className="mt-8 md:mt-12">
            <a href={src} className="block overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 shadow-2xl motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:-translate-y-1" aria-label={alt + ' Open full-size image.'}>
                <Image src={src} width={width} height={height} sizes="(max-width: 1024px) 100vw, 1152px" alt={alt} className="h-auto w-full" />
            </a>
            <figcaption className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>{caption} Select the image to view it full size.</figcaption>
        </figure>
    );
}

export default function SvaaraOpsPage() {
    return (
        <div data-theme="dark" className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}>
            <CaseStudySchema title={title} slug={slug} description={description} datePublished="2026-12-13" skills={['Product Leadership', 'Retail Operations', 'Inventory Management']} image={wholesale} />
            <BreadcrumbSchema items={[{ name: 'Home', url: '/' }, { name: 'Projects', url: '/projects' }, { name: title, url: '/projects/svaara-ops' }]} />
            <main className="flex-grow">
                <article className="text-left">
                <header className="relative flex min-h-[75vh] flex-col items-center justify-center overflow-hidden px-6 pb-20 pt-32 text-center lg:min-h-[90vh] lg:px-12">
                    <div className="pointer-events-none absolute inset-0 bg-noise opacity-30" aria-hidden="true" />
                    <div className="relative z-10 mx-auto max-w-5xl space-y-8">
                        <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-wide sm:px-5 sm:text-sm" style={{ color: 'var(--color-accent)' }}>
                            <span className="h-2 w-2 shrink-0 rounded-full motion-safe:animate-pulse" style={{ backgroundColor: 'var(--color-accent)' }} aria-hidden="true" />
                            Product Lead · Retail and wholesale operations
                        </p>
                        <h1 className="text-4xl font-black leading-[1.1] tracking-tighter md:text-6xl lg:text-7xl">Svaara <span className="gradient-text">Ops</span></h1>
                        <p className="mx-auto max-w-2xl text-xl font-light md:text-2xl" style={{ color: 'var(--color-text-muted)' }}>I started with staff timesheets, then expanded Svaara’s portal into a system for running a clothing business across locations. The same stock can sell at retail or wholesale, but wholesale buyers may pay a different rate if they pick individual pieces instead of taking an assortment.</p>
                    </div>
                </header>

                <section className="border-y border-white/5 px-6 py-16 md:py-24 lg:px-12" aria-labelledby="stock-to-checkout">
                    <div className="mx-auto max-w-6xl">
                        <div className="text-center">
                            <span className="gradient-text mb-3 block text-xs font-bold uppercase tracking-[0.2em]">01</span>
                            <h2 id="stock-to-checkout" className="text-3xl font-bold md:text-4xl">From stock to checkout</h2>
                            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>Stock is received at a per-piece cost and can move between locations without being counted as a sale. At checkout, staff choose the rate that matches how the customer buys. If one option has no price, it stays unavailable instead of being added as free.</p>
                        </div>
                        <CaseImage src={wholesale} width={1600} height={807} alt="Svaara Ops product picker and wholesale checkout showing separate handpicked and assortment rates" caption="Demo data: A fictional buyer handpicks 12 knit tops and takes 8 assorted jeans. The cart applies the two rates and totals the order at ₹6,480." />
                    </div>
                </section>

                <section className="bg-neutral-900/30 px-6 py-16 md:py-24 lg:px-12" aria-labelledby="daily-close">
                    <div className="mx-auto max-w-6xl">
                        <div className="text-center">
                            <span className="gradient-text mb-3 block text-xs font-bold uppercase tracking-[0.2em]">02</span>
                            <h2 id="daily-close" className="text-3xl font-bold md:text-4xl">From checkout to the daily close</h2>
                            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>The owner can see retail and wholesale sales separately, then switch to Payments to see how money was recorded. In this example, the same ₹6,480 wholesale cash sale and a ₹2,520 retail UPI sale make up ₹9,000 in recorded receipts for the day.</p>
                        </div>
                        <CaseImage src={daily} width={1600} height={897} alt="Svaara Ops daily sales summary and Payments views showing retail and wholesale sales, cash and UPI" caption="Demo data: The sales summary shows what sold. The Payments view shows how the shop recorded the money." />
                    <div className="mt-10 grid gap-6 md:mt-14 md:grid-cols-2">
                        <div className="border-gradient p-6 md:p-8">
                            <h3 className="text-lg font-semibold">Returns and stock</h3>
                            <p className="mt-2 leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>The original sale stays on record. Refunding the customer and putting pieces back into stock are separate decisions.</p>
                        </div>
                        <div className="border-gradient p-6 md:p-8">
                            <h3 className="text-lg font-semibold">What shipped</h3>
                            <p className="mt-2 leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>The live portal covers receiving, transfers, retail and wholesale sales, returns, cash reports, staff logins, timesheets and payroll.</p>
                        </div>
                    </div>
                    </div>
                </section>
                <div className="border-t border-white/5 px-6 py-12 text-center">
                    <Link href="/projects" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold transition-colors hover:bg-white/10" style={{ color: 'var(--color-accent)' }}>← Selected Projects</Link>
                </div>
                </article>
            </main>

            <footer className="py-12 px-6 lg:px-12 border-t" style={{ borderColor: 'var(--color-border)' }}>
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm font-light" style={{ color: 'var(--color-text-muted)' }}>
                        © {new Date().getFullYear()} Aakash Sanghvi. Built with intention.
                    </p>
                    <a
                        href="https://www.linkedin.com/in/aakashsanghvi/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors"
                        aria-label="Connect on LinkedIn"
                    >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                        <span>Connect on LinkedIn</span>
                    </a>
                </div>
            </footer>
        </div>
    );
}
