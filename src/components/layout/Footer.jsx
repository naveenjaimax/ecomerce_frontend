const Footer = ({ brandName = "vedastrams" }) => (
  <>
    <style>{`
      .ft-root {
        background: #fff;
        font-family: Arial, sans-serif;
        color: #111;
        border-top: 1px solid #e5e5e5;
      }

      /* ── TOP SECTION ── */
      .ft-top {
        display: grid;
        grid-template-columns: 1fr 1px 1fr;
        gap: 0;
        max-width: 1280px;
        margin: 0 auto;
        padding: 40px 32px 32px;
      }

      /* divider between left and right halves */
      .ft-divider-v {
        background: #e5e5e5;
        width: 1px;
        margin: 0 32px;
      }

      /* ── LEFT HALF ── */
      .ft-left { padding-right: 24px; }

      /* Brand logo */
      .ft-brand {
        font-size: 42px;
        font-weight: 900;
        color: #111;
        line-height: 1;
        margin-bottom: 4px;
        letter-spacing: -1px;
      }
      .ft-brand-bar {
        width: 100%;
        height: 3px;
        background: #ee7361;
        border: none;
        margin: 0 0 28px;
      }

      /* Trust badges row */
      .ft-badges {
        display: flex;
        gap: 28px;
        flex-wrap: wrap;
        margin-bottom: 28px;
        align-items: flex-start;
      }
      .ft-badge-item {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        flex: 1;
        min-width: 120px;
      }
      .ft-badge-icon {
        width: 52px;
        height: 52px;
        border-radius: 50%;
        border: 2.5px solid #111;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: #fff;
        font-size: 10px;
        font-weight: 900;
        text-align: center;
        line-height: 1.2;
        color: #111;
      }
      .ft-badge-icon.accent {
        background: #ee7361;
        border-color: #ee7361;
        color: #fff;
      }
      .ft-badge-text {
        font-size: 12px;
        color: #333;
        line-height: 1.4;
        padding-top: 4px;
      }
      .ft-badge-text strong { display: block; color: #111; font-size: 11px; }

      /* Horizontal divider */
      .ft-hr { border: none; border-top: 1px solid #e5e5e5; margin: 24px 0; }

      /* Contact + App row */
      .ft-contact-app {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 24px;
        margin-bottom: 28px;
      }
      .ft-contact h4, .ft-app h4 {
        font-size: 15px;
        font-weight: 700;
        margin: 0 0 8px;
        color: #111;
      }
      .ft-contact p {
        font-size: 12px;
        color: #555;
        margin: 0 0 10px;
        line-height: 1.5;
      }
      .ft-contact a {
        display: block;
        font-size: 12px;
        color: #ee7361;
        text-decoration: underline;
        margin-bottom: 6px;
        cursor: pointer;
      }
      .ft-contact a:hover { opacity: 0.75; }

      /* App store buttons */
      .ft-app-btns { display: flex; gap: 10px; flex-wrap: wrap; }
      .ft-app-btn {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: #111;
        color: #fff;
        border-radius: 6px;
        padding: 8px 14px;
        font-size: 11px;
        text-decoration: none;
        font-weight: 600;
        transition: background 0.2s;
        white-space: nowrap;
      }
      .ft-app-btn:hover { background: #ee7361; }
      .ft-app-btn svg { flex-shrink: 0; }
      .ft-app-btn-sub { font-size: 9px; font-weight: 400; opacity: 0.8; display: block; }
      .ft-app-btn-label { font-size: 13px; font-weight: 700; display: block; }

      /* Social icons */
      .ft-socials {
        display: flex;
        gap: 16px;
        align-items: center;
        margin-top: 4px;
      }
      .ft-social-icon {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        border: 1.5px solid #ccc;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #444;
        cursor: pointer;
        transition: border-color 0.2s, color 0.2s;
        background: #fff;
      }
      .ft-social-icon:hover { border-color: #ee7361; color: #ee7361; }

      /* ── RIGHT HALF ── */
      .ft-right { padding-left: 24px; }
      .ft-links-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 16px 8px;
      }
      .ft-link-col h5 {
        font-size: 13px;
        font-weight: 700;
        color: #111;
        margin: 0 0 12px;
        text-transform: none;
      }
      .ft-link-col ul {
        list-style: none;
        padding: 0; margin: 0;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .ft-link-col ul li a {
        font-size: 12px;
        color: #555;
        text-decoration: none;
        transition: color 0.15s;
      }
      .ft-link-col ul li a:hover { color: #ee7361; }

      /* Registered address block */
      .ft-address {
        margin-top: 32px;
        padding-top: 20px;
        border-top: 1px solid #e5e5e5;
      }
      .ft-address h6 {
        font-size: 12px;
        font-weight: 700;
        color: #111;
        margin: 0 0 6px;
      }
      .ft-address p {
        font-size: 11px;
        color: #666;
        margin: 0 0 4px;
        line-height: 1.6;
      }
      .ft-address span { color: #111; font-weight: 600; }

      /* ── BOTTOM BAR ── */
      .ft-bottom {
        border-top: 1px solid #e5e5e5;
        max-width: 1280px;
        margin: 0 auto;
        padding: 16px 32px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 10px;
      }
      .ft-bottom-links {
        display: flex;
        gap: 20px;
        flex-wrap: wrap;
        list-style: none;
        padding: 0; margin: 0;
      }
      .ft-bottom-links li a {
        font-size: 11px;
        color: #555;
        text-decoration: none;
        transition: color 0.15s;
      }
      .ft-bottom-links li a:hover { color: #ee7361; }
      .ft-copyright {
        font-size: 11px;
        color: #999;
      }

      /* ── Responsive ── */
      @media (max-width: 1024px) {
        .ft-top {
          grid-template-columns: 1fr;
          padding: 32px 24px;
        }
        .ft-divider-v { display: none; }
        .ft-left { padding-right: 0; border-bottom: 1px solid #e5e5e5; padding-bottom: 32px; margin-bottom: 32px; }
        .ft-right { padding-left: 0; }
      }
      @media (max-width: 640px) {
        .ft-contact-app { grid-template-columns: 1fr; }
        .ft-links-grid  { grid-template-columns: 1fr 1fr; }
        .ft-bottom      { flex-direction: column; align-items: flex-start; padding: 16px 20px; }
        .ft-badges      { gap: 16px; }
        .ft-top         { padding: 24px 16px; }
      }
      @media (max-width: 400px) {
        .ft-links-grid { grid-template-columns: 1fr; }
      }
    `}</style>

    <footer className="ft-root">
      <div className="ft-top">

        {/* ── LEFT ── */}
        <div className="ft-left">

          {/* Brand */}
          <div className="ft-brand">{brandName.slice(0, 2)}<span style={{ fontWeight: 300 }}>{brandName.slice(2)}</span></div>
          <hr className="ft-brand-bar" />

          {/* Trust badges */}
          <div className="ft-badges">
            <div className="ft-badge-item">
              <div className="accent"><img src="https://img.damensch.com/icons/warrenty-image.svg" alt="" /></div>
              <div className="ft-badge-text">
                <strong>First Buy Innerwear</strong>
                Refund Guarantee
              </div>
            </div>
            <div className="ft-badge-item">
              <div ><img src="https://img.damensch.com/icons/premium-image.svg" alt="" /></div>
              <div className="ft-badge-text">
                <strong>Premium</strong>
                The Finest Materials
              </div>
            </div>
            <div className="ft-badge-item">
              <div className=" accent"><img src="https://img.damensch.com/icons/15days.svg" alt="" /></div>
              <div className="ft-badge-text">
                <strong>Easy Returns</strong>
                &amp; Exchange
              </div>
            </div>
          </div>

          <hr className="ft-hr" />

          {/* Contact + App */}
          <div className="ft-contact-app">
            <div className="ft-contact">
              <h4>Contact Us</h4>
              <p>Need help? Get in touch with us and we'll be more than happy to guide you through!</p>
              <a href="mailto:support@vedastrams.com">support@vedanshi.com</a>
              <a href="#">Chat with us</a>
            </div>
            <div className="ft-app">
              <h4>Experience the {brandName} Mobile App</h4>
              <div className="ft-app-btns">
                <a href="#" className="ft-app-btn">
                  {/* Google Play icon */}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.76c.37.2.8.22 1.19.04l11.6-6.7-2.53-2.53-10.26 9.19zm-1.68-21c-.28.33-.44.77-.44 1.3v17.88c0 .53.16.97.44 1.3l.07.07 10.02-10.02v-.24L1.57 2.69l-.07.07zm21.37 9.02l-2.88-1.65-2.79 2.79 2.79 2.79 2.9-1.67c.83-.48.83-1.26-.02-1.26zm-19.37 9.53l2.53-2.53 10.26-9.19-11.6-6.7c-.39-.18-.82-.16-1.19.04l10.26 9.19-10.26 9.19z"/></svg>
                  <span>
                    <span className="ft-app-btn-sub">Get it on</span>
                    <span className="ft-app-btn-label">Google Play</span>
                  </span>
                </a>
                <a href="#" className="ft-app-btn">
                  {/* Apple icon */}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                  <span>
                    <span className="ft-app-btn-sub">Download on the</span>
                    <span className="ft-app-btn-label">App Store</span>
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Social icons */}
          <div className="ft-socials">
            {/* Instagram */}
            <div className="ft-social-icon" title="Instagram">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </div>
            {/* Facebook */}
            <div className="ft-social-icon" title="Facebook">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </div>
            {/* Twitter / X */}
            <div className="ft-social-icon" title="Twitter">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </div>
            {/* YouTube */}
            <div className="ft-social-icon" title="YouTube">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#fff"/></svg>
            </div>
            {/* LinkedIn */}
            <div className="ft-social-icon" title="LinkedIn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
            </div>
          </div>
        </div>

        {/* Vertical divider */}
        <div className="ft-divider-v" />

        {/* ── RIGHT ── */}
        <div className="ft-right">
          <div className="ft-links-grid">

            <div className="ft-link-col">
              <h5>Trending Searches</h5>
              <ul>
                {["All Shorts","All Sweatshirts","All Trunks","All T-Shirts","Bamboo Vests","Innerwear Packs","Joggers & Pyjamas","Special Price","Tank Tops"].map(l => (
                  <li key={l}><a href="#">{l}</a></li>
                ))}
              </ul>
            </div>

            <div className="ft-link-col">
              <h5>Shop Innerwear</h5>
              <ul>
                {["All Boxers","Boxer Briefs","Briefs","Cotton Vests","Innerwear Packs","Trunks","Vests"].map(l => (
                  <li key={l}><a href="#">{l}</a></li>
                ))}
              </ul>
            </div>

            <div className="ft-link-col">
              <h5>Shop Outerwear</h5>
              <ul>
                {["All T-Shirts","All Shorts","All Hoodies","All Shirts","All Sweatshirts","All Joggers & Pyjamas","All Tank Tops"].map(l => (
                  <li key={l}><a href="#">{l}</a></li>
                ))}
              </ul>
            </div>

          </div>

          {/* Registered address */}
          <div className="ft-address">
            <h6>Registered address:</h6>
            <p>2nd Floor, JB House, 4th Cross, 5th Block, 110, Koramangala Industrial Layout, Bengaluru, Karnataka 560095</p>
            <p>CIN: <span>U74995KA2018PTC150647</span></p>
          </div>
        </div>

      </div>

      {/* ── BOTTOM BAR ── */}
      <div className="ft-bottom">
        <ul className="ft-bottom-links">
          {["Store Locator","Terms of Service","Privacy Policy","Blog","About Us","FAQs","Collaboration"].map(l => (
            <li key={l}><a href="#">{l}</a></li>
          ))}
        </ul>
        <span className="ft-copyright">© 2026 {brandName} Apparel Pvt. Ltd. All Rights Reserved</span>
      </div>
    </footer>
  </>
);

export default Footer;