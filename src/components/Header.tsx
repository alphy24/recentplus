import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-navy-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-purple-500">
            <span className="text-sm font-bold text-white">R+</span>
          </div>
          <span className="text-xl font-bold text-white">
            Recent<span className="text-orange-500">Plus</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          <Link href="/services" className="text-sm text-slate-300 transition hover:text-white">
            Services
          </Link>
          <Link href="/portfolio" className="text-sm text-slate-300 transition hover:text-white">
            Portfolio
          </Link>
          <Link href="/about" className="text-sm text-slate-300 transition hover:text-white">
            About
          </Link>
          <Link href="/blog" className="text-sm text-slate-300 transition hover:text-white">
            Blog
          </Link>
          <Link href="/contact" className="text-sm text-slate-300 transition hover:text-white">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="hidden rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:shadow-orange-500/40 sm:inline-block"
          >
            Free Website Audit
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

function MobileMenu() {
  return (
  <details className="relative lg:hidden">
    <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-white/10 text-white [&::-webkit-details-marker]:hidden">
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </summary>
    <nav className="absolute right-0 top-12 w-64 rounded-xl border border-white/10 bg-navy-900 p-4 shadow-xl">
      <Link href="/services" className="block rounded-lg px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5 hover:text-white">Services</Link>
      <Link href="/portfolio" className="block rounded-lg px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5 hover:text-white">Portfolio</Link>
      <Link href="/about" className="block rounded-lg px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5 hover:text-white">About</Link>
      <Link href="/blog" className="block rounded-lg px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5 hover:text-white">Blog</Link>
      <Link href="/contact" className="block rounded-lg px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5 hover:text-white">Contact</Link>
      <Link href="/contact" className="mt-2 block rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-2.5 text-center text-sm font-semibold text-white">
        Free Website Audit
      </Link>
    </nav>
  </details>
  );
}
