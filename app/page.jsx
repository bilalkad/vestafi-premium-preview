"use client";

import React, { useEffect, useState } from "react";

const APPLY_URL = "https://www.vestafi.co/apply";
const PUBLIC_BASE = import.meta.env.BASE_URL ?? "/";
const assetPath = (path) => `${PUBLIC_BASE}${path.replace(/^\//, "")}`;

const Arrow = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20">
    <path d="M4 10h11M11 6l4 4-4 4" />
  </svg>
);

const Wordmark = ({ light = false }) => (
  <a className={`wordmark ${light ? "wordmark--light" : ""}`} href="#top" aria-label="VestaFi home">
    <img src={assetPath("assets/vestafi-logo.webp")} alt="" width="128" height="53" />
  </a>
);

function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("resize", close);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("resize", close);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Wordmark />
        <nav id="primary-nav" className={`main-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
          <a href="#model" onClick={() => setOpen(false)}>How It Works</a>
          <a href="#standards" onClick={() => setOpen(false)}>The Standard</a>
          <a href="#founder" onClick={() => setOpen(false)}>About</a>
          <a href="#questions" onClick={() => setOpen(false)}>Questions</a>
          <a className="mobile-apply" href={APPLY_URL} onClick={() => setOpen(false)}>Apply to Join</a>
        </nav>
        <div className="nav-actions">
          <a className="button button--small" href={APPLY_URL}>
            Apply to Join <Arrow />
          </a>
        </div>
        <button
          className="menu-button"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="primary-nav"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy reveal">
        <p className="eyebrow"><span /> Private Apartment Society · Kampala</p>
        <h1>Apartment ownership, built for those who won’t wait alone.</h1>
        <p className="hero-lede">
          VestaFi brings aligned members into a private circle built around specific
          apartments, disciplined operations, and rental income based on what each
          home actually earns.
        </p>
        <div className="hero-actions">
          <a className="button button--large" href={APPLY_URL}>
            Apply to Join the Circle <Arrow />
          </a>
          <a className="underlined-link" href="#model">See How It Works</a>
        </div>
        <p className="microcopy">Human-reviewed applications. Acceptance is not automatic.</p>
      </div>
      <figure className="hero-visual reveal">
        <img
          src={assetPath("assets/vestafi-kampala-hero.webp")}
          alt="Architectural concept of a contemporary condominium at dusk in Kampala"
          width="1536"
          height="1024"
          fetchPriority="high"
        />
        <figcaption>
          <span>01</span>
          <p><strong>A quieter path into ownership.</strong> Conceptual architectural portrait—not a listed property.</p>
        </figcaption>
        <div className="hero-stamp" aria-hidden="true">
          <span>VESTAFI</span>
          <span>EST. 2022</span>
        </div>
      </figure>
    </section>
  );
}

function ProofBar() {
  return (
    <section className="proof-bar" aria-label="VestaFi operating principles">
      <div>
        <span className="proof-label">Built in Uganda</span>
        <strong>Operating since 2022</strong>
      </div>
      <div>
        <span className="proof-label">Member choice</span>
        <strong>Specific apartments—not a blind pool</strong>
      </div>
      <div>
        <span className="proof-label">Income standard</span>
        <strong>Actual rent—not projected promises</strong>
      </div>
      <div>
        <span className="proof-label">Access</span>
        <strong>Private, application-led membership</strong>
      </div>
    </section>
  );
}

const routes = [
  {
    number: "01",
    label: "Start Together",
    title: "Co-own a specific apartment.",
    body: "Choose a listed apartment, understand its operating context, and participate alongside aligned members—each position tied to the home you selected.",
    art: (
      <svg aria-hidden="true" className="route-art" viewBox="0 0 260 150">
        <rect x="74" y="28" width="112" height="92" rx="2" />
        <path d="M91 120V55h78v65M108 55V38h44v17M106 75h18v18h-18zM137 75h18v18h-18zM122 120V102h17v18" />
        <circle cx="36" cy="112" r="12" /><circle cx="224" cy="112" r="12" />
        <path d="M48 112h26M186 112h26M36 100V78M224 100V78" />
      </svg>
    ),
  },
  {
    number: "02",
    label: "Own Fully",
    title: "Hold the whole apartment.",
    body: "For members ready to acquire an entire unit, VestaFi provides the same operational discipline: tenant placement, maintenance, income tracking, and reporting.",
    art: (
      <svg aria-hidden="true" className="route-art" viewBox="0 0 260 150">
        <path d="M52 117h156M76 117V46l54-24 54 24v71M97 117V64h66v53" />
        <path d="M111 78h14v15h-14zM138 78h14v15h-14zM123 117v-16h14v16" />
        <path className="accent-stroke" d="M54 46l76-34 76 34" />
      </svg>
    ),
  },
  {
    number: "03",
    label: "Bring an Apartment",
    title: "Put an existing unit to work.",
    body: "Apartment owners can enter VestaFi’s managed short-stay and internal booking flow—connecting a real asset to operating support and vetted demand.",
    art: (
      <svg aria-hidden="true" className="route-art" viewBox="0 0 260 150">
        <path d="M51 119h158M68 119V48h86v71M87 69h17v17H87zM118 69h17v17h-17zM87 98h17v21" />
        <path className="accent-stroke" d="M154 82h41M182 69l13 13-13 13" />
        <circle cx="203" cy="82" r="22" />
      </svg>
    ),
  },
];

function Model() {
  return (
    <section className="section section--paper" id="model">
      <div className="section-heading reveal">
        <p className="eyebrow"><span /> The VestaFi Model</p>
        <h2>Three doors. One operating standard.</h2>
        <p>
          The route changes. The discipline does not: a real apartment, recorded
          participation, visible operations, and income linked to performance.
        </p>
      </div>
      <div className="route-grid">
        {routes.map((route) => (
          <article className="route-card reveal" key={route.number}>
            <div className="route-meta"><span>{route.number}</span>{route.label}</div>
            {route.art}
            <h3>{route.title}</h3>
            <p>{route.body}</p>
          </article>
        ))}
      </div>
      <p className="section-note reveal">
        Specific availability, ownership documentation, costs, and transfer terms are
        shared with accepted applicants before participation.
      </p>
    </section>
  );
}

const steps = [
  ["Apply", "Tell VestaFi who you are, what you are seeking, and why the circle fits."],
  ["Human Review", "A person reviews every application. Membership is selective by design."],
  ["Private Access", "Accepted members enter the platform and see the homes currently open."],
  ["Choose", "Review an apartment’s context and decide where—and whether—to participate."],
  ["Operate", "VestaFi coordinates tenants, maintenance, income collection, and records."],
  ["Receive & Review", "Distributions follow actual rental performance and the agreed terms."],
];

function Process() {
  return (
    <section className="section process-section">
      <div className="process-intro reveal">
        <p className="eyebrow eyebrow--light"><span /> From Interest to Ownership</p>
        <h2>Nothing begins with a payment.</h2>
        <p>
          It begins with understanding. VestaFi is designed to slow the right decisions
          down—and make every important step visible.
        </p>
        <a className="button button--cream" href={APPLY_URL}>Begin Your Application <Arrow /></a>
      </div>
      <ol className="steps">
        {steps.map(([title, body], index) => (
          <li className="step reveal" key={title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div><h3>{title}</h3><p>{body}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Standards() {
  return (
    <section className="section standards" id="standards">
      <div className="standards-copy reveal">
        <p className="eyebrow"><span /> The Standard</p>
        <h2>Proof before persuasion.</h2>
        <p className="large-copy">
          This is not a promise of effortless wealth. It is a documented way to take
          part in real apartments, with the patience real ownership demands.
        </p>
      </div>
      <div className="ledger reveal" aria-label="VestaFi operating standards">
        <div className="ledger-head"><span>Operating Principle</span><span>What It Means</span></div>
        <div><strong>Apartment-level choice</strong><p>You decide which specific property you participate in.</p></div>
        <div><strong>Actual operating results</strong><p>Income follows collected rent, occupancy, costs, and agreed terms—not a guaranteed return.</p></div>
        <div><strong>Recorded participation</strong><p>Member positions and apartment activity are documented inside the private platform.</p></div>
        <div><strong>Defined access windows</strong><p>Capital access follows communicated windows rather than on-demand withdrawals.</p></div>
        <div><strong>Human oversight</strong><p>Applications, operations, and member relationships remain deliberately human-led.</p></div>
      </div>
    </section>
  );
}

function Founder() {
  return (
    <section className="founder-section" id="founder">
      <div className="founder-image reveal">
        <img
          src={assetPath("assets/hakiza-ronald.webp")}
          alt="Hakiza Ronald, founder and operator of VestaFi"
          width="640"
          height="800"
          loading="lazy"
        />
        <div className="founder-caption"><span>Founder & Operator</span><strong>Hakiza Ronald</strong></div>
      </div>
      <div className="founder-copy reveal">
        <p className="eyebrow"><span /> Built by an Operator</p>
        <h2>Started with apartments—not a pitch deck.</h2>
        <p className="large-copy">
          Before opening the circle, Hakiza acquired and managed apartments himself:
          learning rent collection, occupancy, maintenance cycles, cash-flow discipline,
          and reporting from the ground up.
        </p>
        <p>
          His earlier company, Ugabus.com, built a bus e-ticketing platform in Uganda,
          expanded across Sub-Saharan Africa, and exited in 2022. VestaFi carries the same
          operator’s instinct: make the system practical, document the work, then scale
          deliberately.
        </p>
        <div className="founder-tags" aria-label="Founder credentials">
          <span>YALI Alumnus</span>
          <span>U.S. IVLP Alumnus</span>
          <span>East African Operator</span>
        </div>
      </div>
    </section>
  );
}

const faqs = [
  ["Is VestaFi open to everyone?", "No. VestaFi is a private, invitation-based circle. You apply first, a human reviews your fit, and access is offered to accepted applicants."],
  ["Are rental returns guaranteed?", "No. Distributions depend on actual apartment operations—including collected rent, occupancy, costs, and the specific terms shared with members. The page makes no guaranteed-return claim."],
  ["Do members contribute to a blind pool?", "No. VestaFi’s published model says members choose specific apartments and decide what to allocate, with participation tied to the selected apartment."],
  ["Can I withdraw capital at any time?", "No. Capital access follows predefined windows communicated before participation. VestaFi is not positioned as a daily withdrawal account."],
  ["What happens after I am accepted?", "You receive private platform access, review available apartments and their context, select a path, and receive the relevant ownership, operating, and transfer documents before committing."],
  ["Who handles the apartment day to day?", "VestaFi’s role includes tenant placement, maintenance coordination, income collection, and member reporting, subject to the terms for the specific apartment."],
];

function Questions() {
  return (
    <section className="section faq-section" id="questions">
      <div className="faq-intro reveal">
        <p className="eyebrow"><span /> Questions Worth Asking</p>
        <h2>Clarity before commitment.</h2>
        <p>
          Premium does not mean mysterious. These are the questions any serious
          prospective member should ask before moving forward.
        </p>
      </div>
      <div className="faq-list">
        {faqs.map(([question, answer], index) => (
          <details className="faq-item reveal" key={question}>
            <summary><span>{String(index + 1).padStart(2, "0")}</span>{question}<i aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="final-orbit" aria-hidden="true"><span /><span /><span /></div>
      <div className="reveal">
        <p className="eyebrow eyebrow--light"><span /> Private by Design</p>
        <h2>Your next apartment may begin with a conversation.</h2>
        <p>
          Apply to be considered for the VestaFi circle. A real person will review your
          application and share the next step if there is a fit.
        </p>
        <a className="button button--cream button--large" href={APPLY_URL}>
          Apply to Join VestaFi <Arrow />
        </a>
        <small>No payment is required to apply.</small>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="footer-main">
        <div>
          <Wordmark light />
          <p>Apartment ownership, made practical through a private East African society.</p>
        </div>
        <div><span>Explore</span><a href="#model">How It Works</a><a href="#standards">The Standard</a><a href="#founder">About</a></div>
        <div><span>Members</span><a href={APPLY_URL}>Apply to Join</a><p>Private access shared after acceptance</p><a href="mailto:hq@vestafi.co">hq@vestafi.co</a></div>
        <div><span>Company</span><p>Kampala, Uganda</p><p>Zenolius Holdings Limited</p></div>
      </div>
      <div className="legal">
        <p>
          VestaFi is a trading name for Zenolius Holdings Limited, incorporated in Uganda.
          Membership is by application and subject to review. This page is not an offer to
          sell securities. Ownership details, transfer terms, costs, risks, and member
          documentation are provided to accepted applicants. Rental income is not guaranteed.
        </p>
        <p>© 2026 VestaFi. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <ProofBar />
        <Model />
        <Process />
        <Standards />
        <Founder />
        <Questions />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
