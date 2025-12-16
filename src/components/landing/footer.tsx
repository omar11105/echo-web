export function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-[#334155]/30">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl text-transparent bg-clip-text bg-gradient-to-r from-[#4DD0E1] to-[#5C6BC0] mb-2 font-bold">
              Echo
            </h3>
            <p className="text-[#64748B]">© Echo 2025. All rights reserved.</p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex gap-8">
              <li>
                <a
                  href="#"
                  className="text-[#9AA5B1] hover:text-[#4DD0E1] transition-colors"
                  aria-label="Privacy Policy"
                >
                  Privacy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[#9AA5B1] hover:text-[#4DD0E1] transition-colors"
                  aria-label="Terms of Service"
                >
                  Terms
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[#9AA5B1] hover:text-[#4DD0E1] transition-colors"
                  aria-label="Contact Us"
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Social media links">
            <ul className="flex gap-4">
              <li>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-[#1E293B]/50 backdrop-blur-sm border border-[#334155] flex items-center justify-center hover:border-[#4DD0E1]/50 transition-all"
                  aria-label="Instagram"
                >
                  <span className="text-[#9AA5B1] text-xs">IG</span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-[#1E293B]/50 backdrop-blur-sm border border-[#334155] flex items-center justify-center hover:border-[#4DD0E1]/50 transition-all"
                  aria-label="TikTok"
                >
                  <span className="text-[#9AA5B1] text-xs">TT</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}

