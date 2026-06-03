import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full py-20 bg-surface dark:bg-surface-dim border-t border-outline-variant mt-auto">
      <div className="grid grid-cols-12 gap-gutter px-6 md:px-16 max-w-[1440px] mx-auto">
        <div className="col-span-12 lg:col-span-4 mb-12 lg:mb-0">
          <div className="font-headline-md text-2xl font-bold text-on-surface mb-6 tracking-tighter">
            TECH_EDITION
          </div>
          <p className="text-on-surface-variant max-w-xs font-body-md text-sm leading-relaxed">
            Defining the bleeding edge of the modern development stack through deep technical insights and editorial excellence.
          </p>
        </div>

        <div className="col-span-6 md:col-span-3 lg:col-span-2">
          <h5 className="font-label-mono text-xs text-primary-fixed-dim uppercase mb-8 tracking-widest">
            Navigation
          </h5>
          <ul className="space-y-4 font-label-mono text-sm">
            <li>
              <Link href="/" className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/articles" className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors">
                Articles
              </Link>
            </li>
            <li>
              <Link href="/search" className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors">
                Topics
              </Link>
            </li>
            <li>
              <Link href="/newsletter" className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors">
                Newsletter
              </Link>
            </li>
          </ul>
        </div>

        <div className="col-span-6 md:col-span-3 lg:col-span-2">
          <h5 className="font-label-mono text-xs text-primary-fixed-dim uppercase mb-8 tracking-widest">
            Resources
          </h5>
          <ul className="space-y-4 font-label-mono text-sm">
            <li>
              <a href="#" className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors">
                RSS Feed
              </a>
            </li>
            <li>
              <a href="#" className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors">
                Style Guide
              </a>
            </li>
            <li>
              <a href="#" className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors">
                Terms of Use
              </a>
            </li>
            <li>
              <a href="#" className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors">
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>

        <div className="col-span-12 md:col-span-6 lg:col-span-4 mt-12 lg:mt-0">
          <h5 className="font-label-mono text-xs text-primary-fixed-dim uppercase mb-8 tracking-widest">
            Social Connect
          </h5>
          <div className="flex gap-6 mb-8">
            {["X", "GH", "LI", "IN"].map((soc) => (
              <a
                key={soc}
                href="#"
                className="w-12 h-12 border border-outline-variant flex items-center justify-center hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-all group font-label-mono"
              >
                <span className="group-hover:scale-110 transition-transform">{soc}</span>
              </a>
            ))}
          </div>
          <div className="p-4 bg-surface-container border-l-2 border-primary-fixed-dim">
            <p className="font-code-block text-[12px] text-on-surface-variant">
              SYSTEM_STATUS: <span className="text-primary-fixed-dim">OPERATIONAL</span>
              <br />
              UPTIME: <span className="text-on-surface">99.98%</span>
            </p>
          </div>
        </div>

        <div className="col-span-12 mt-20 pt-8 border-t border-outline-variant flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="font-label-mono text-xs text-on-surface-variant">
            © 2024 TECH_EDITION. BUILT FOR THE MODERN STACK.
          </div>
          <div className="flex gap-8 font-label-mono text-[12px] uppercase tracking-tighter">
            <span className="text-outline-variant">V1.0.4-STABLE</span>
            <span className="text-outline-variant">LOC: 51.5074° N, 0.1278° W</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
