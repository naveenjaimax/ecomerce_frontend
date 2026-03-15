const Footer = ({ brandName = "vedanshi" }) => {
  const brand1 = brandName.slice(0, 2);
  const brand2 = brandName.slice(2);

  const trendingLinks = ["All Shorts", "All Sweatshirts", "All Trunks", "All T-Shirts", "Bamboo Vests", "Innerwear Packs", "Joggers & Pyjamas", "Special Price", "Tank Tops"];
  const innerwearLinks = ["All Boxers", "Boxer Briefs", "Briefs", "Cotton Vests", "Innerwear Packs", "Trunks", "Vests"];
  const outerwearLinks = ["All T-Shirts", "All Shorts", "All Hoodies", "All Shirts", "All Sweatshirts", "All Joggers & Pyjamas", "All Tank Tops"];
  const bottomLinks = ["Store Locator", "Terms of Service", "Privacy Policy", "Blog", "About Us", "FAQs", "Collaboration"];

  return (
    <footer className="bg-[#faf9f7] border-t border-[#ede9e4] font-sans">

      {/* ── TOP SECTION ── */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-[1fr_1px_1fr] gap-0">

        {/* ── LEFT ── */}
        <div className="pr-0 lg:pr-10 pb-10 lg:pb-0 border-b lg:border-b-0 border-[#ede9e4]">

          {/* Brand */}
          <div className="mb-1">
            <span className="text-5xl font-black text-[#1a1a1a] tracking-tight leading-none">
              {brand1}<span className="font-light">{brand2}</span>
            </span>
          </div>
          <div className="w-full h-[6px] bg-[#ee7361] mb-8 rounded-full" />

          {/* Trust badges */}
          <div className="flex flex-wrap gap-6 mb-8">
            {[
              { src: "https://img.damensch.com/icons/warrenty-image.svg", title: "First Buy Innerwear", sub: "Refund Guarantee" },
              { src: "https://img.damensch.com/icons/premium-image.svg", title: "Premium Quality", sub: "The Finest Materials" },
              { src: "https://img.damensch.com/icons/15days.svg", title: "Easy Returns", sub: "& Exchange" },
            ].map(({ src, title, sub }) => (
              <div key={title} className="flex items-start gap-3 flex-1 min-w-[140px]">
                <img src={src} alt={title} className="w-10 h-10 object-contain flex-shrink-0" />
                <div className="pt-1">
                  <p className="text-[11px] font-bold text-[#1a1a1a] leading-tight">{title}</p>
                  <p className="text-[11px] text-[#888] leading-snug">{sub}</p>
                </div>
              </div>
            ))}
          </div>

          <hr className="border-none border-t border-[#ede9e4] mb-6" />

          {/* Contact + App */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            <div>
              <h4 className="text-sm font-bold text-[#1a1a1a] mb-2">Contact Us</h4>
              <p className="text-xs text-[#666] leading-relaxed mb-3">Need help? Get in touch and we'll be happy to guide you!</p>
              <a href="mailto:support@vedanshi.com" className="block text-xs text-[#ee7361] underline underline-offset-2 mb-1.5 hover:opacity-70 transition-opacity">support@vedanshi.com</a>
              <a href="#" className="block text-xs text-[#ee7361] underline underline-offset-2 hover:opacity-70 transition-opacity">Chat with us</a>
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#1a1a1a] mb-3">Get the App</h4>
              <div className="flex flex-col gap-2">
                {[
                  {
                    sub: "Get it on", label: "Google Play",
                    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.76c.37.2.8.22 1.19.04l11.6-6.7-2.53-2.53-10.26 9.19zm-1.68-21c-.28.33-.44.77-.44 1.3v17.88c0 .53.16.97.44 1.3l.07.07 10.02-10.02v-.24L1.57 2.69l-.07.07zm21.37 9.02l-2.88-1.65-2.79 2.79 2.79 2.79 2.9-1.67c.83-.48.83-1.26-.02-1.26zm-19.37 9.53l2.53-2.53 10.26-9.19-11.6-6.7c-.39-.18-.82-.16-1.19.04l10.26 9.19-10.26 9.19z" /></svg>
                  },
                  {
                    sub: "Download on the", label: "App Store",
                    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" /></svg>
                  },
                ].map(({ sub, label, icon }) => (
                  <a key={label} href="#"
                    className="inline-flex items-center gap-2.5 bg-[#1a1a1a] text-white rounded-lg px-4 py-2.5 hover:bg-[#ee7361] transition-colors duration-200 w-fit">
                    {icon}
                    <span>
                      <span className="block text-[9px] font-normal opacity-80">{sub}</span>
                      <span className="block text-[13px] font-bold leading-tight">{label}</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Socials */}
          <div className="flex gap-3">
            {[
              { title: "Instagram", icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg> },
              { title: "Facebook", icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg> },
              { title: "Twitter", icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg> },
              { title: "YouTube", icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#faf9f7" /></svg> },
              { title: "LinkedIn", icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg> },
            ].map(({ title, icon }) => (
              <button key={title} title={title}
                className="w-9 h-9 rounded-full border border-[#ddd] bg-white flex items-center justify-center text-[#555] hover:border-[#ee7361] hover:text-[#ee7361] hover:bg-[#ee7361]/5 transition-all duration-200">
                {icon}
              </button>
            ))}
          </div>
        </div>

        {/* Vertical divider — desktop only */}
        <div className="hidden lg:block w-px bg-[#ede9e4] mx-10" />

        {/* ── RIGHT ── */}
        <div className="pt-10 lg:pt-0 pl-0 lg:pl-2">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">

            {[
              { heading: "Trending Searches", links: trendingLinks },
              { heading: "Shop Innerwear", links: innerwearLinks },
              { heading: "Shop Outerwear", links: outerwearLinks },
            ].map(({ heading, links }) => (
              <div key={heading}>
                <h5 className="text-xs font-bold text-[#1a1a1a] uppercase tracking-widest mb-4">{heading}</h5>
                <ul className="flex flex-col gap-2.5">
                  {links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-xs text-[#777] hover:text-[#ee7361] transition-colors duration-150">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

          </div>

          {/* Address */}
          <div className="mt-10 pt-6 border-t border-[#ede9e4]">
            <h6 className="text-xs font-bold text-[#1a1a1a] mb-2 uppercase tracking-wider">Registered Address</h6>
            <p className="text-[11px] text-[#888] leading-relaxed mb-1">
              2nd Floor, JB House, 4th Cross, 5th Block, 110, Koramangala Industrial Layout, Bengaluru, Karnataka 560095
            </p>
            <p className="text-[11px] text-[#888]">
              CIN: <span className="font-semibold text-[#444]">U74995KA2018PTC150647</span>
            </p>
          </div>
        </div>

      </div>

      {/* ── BOTTOM BAR ── */}
      <div className="border-t border-[#ede9e4]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 flex-wrap">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 list-none p-0 m-0">
            {bottomLinks.map((l) => (
              <li key={l}>
                <a href="#" className="text-[11px] text-[#888] hover:text-[#ee7361] transition-colors duration-150">
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <span className="text-[11px] text-[#aaa]">
            © 2026 {brandName} Apparel Pvt. Ltd. All Rights Reserved
          </span>
        </div>
      </div>

    </footer>
  );
};

export default Footer;