import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full py-10 md:py-12 bg-surface dark:bg-surface-dim border-t border-outline-variant mt-auto">
      <div className="grid grid-cols-12 gap-gutter px-6 md:px-16 max-w-[1440px] mx-auto">
        <div className="col-span-12 lg:col-span-4 mb-8 lg:mb-0">
          <div className="font-headline-md text-2xl font-bold text-on-surface mb-4">
            Tech Edition
          </div>
          <p className="text-on-surface-variant max-w-xs font-sans text-sm leading-relaxed">
            Defining the bleeding edge of the modern development stack through deep technical insights and editorial excellence.
          </p>
        </div>

        <div className="col-span-6 md:col-span-3 lg:col-span-2">
          <h5 className="font-sans text-xs font-bold text-primary-fixed-dim uppercase mb-4 tracking-wider">
            Navigation
          </h5>
          <ul className="space-y-3 font-sans text-sm">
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
          <h5 className="font-sans text-xs font-bold text-primary-fixed-dim uppercase mb-4 tracking-wider">
            Resources
          </h5>
          <ul className="space-y-3 font-sans text-sm">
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

        <div className="col-span-12 md:col-span-6 lg:col-span-4 mt-8 lg:mt-0">
          <h5 className="font-sans text-xs font-bold text-primary-fixed-dim uppercase mb-4 tracking-wider">
            Social Connect
          </h5>
          <div className="flex gap-4 mb-4">
            {["X", "GH", "LI", "IN"].map((soc) => (
              <a
                key={soc}
                href="#"
                className="w-12 h-12 border border-outline-variant flex items-center justify-center hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-all group font-sans"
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

        <div className="col-span-12 mt-10 md:mt-12 pt-6 border-t border-outline-variant flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="font-sans text-xs text-on-surface-variant">
            © {new Date().getFullYear()} Tech Edition. Built for the modern stack.
          </div>
          <div className="flex gap-8 font-sans text-[12px] uppercase tracking-tighter">
            <span className="text-outline-variant">V1.0.4-STABLE</span>
            <span className="text-outline-variant">LOC: 51.5074° N, 0.1278° W</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
