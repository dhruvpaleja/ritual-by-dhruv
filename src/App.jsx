import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

/* ---------- shared motion ---------- */
function Reveal({ children, delay = 0, className = "", as = "div" }) {
  const C = motion[as];
  return (
    <C className={className} initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}>{children}</C>
  );
}

function useLenis() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf, lenis;
    import("lenis").then(({ default: Lenis }) => {
      lenis = new Lenis({ lerp: 0.1 });
      const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    });
    return () => { cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);
}

/* ---------- data: ritual.net/blog and ritual.net/research, read 8 Dec 2026 ---------- */
// Blog posts (ritual.net/blog), by month.
const POSTS = [
  ["2023-11", "Introducing Ritual"],
  ["2024-02", "Ritual × EigenLayer: Restaking for AI"],
  ["2024-03", "Ritual × Celestia: Modularity for Decentralized AI"],
  ["2024-03", "Ritual × MyShell: A New AI Creator Economy"],
  ["2024-04", "Welcoming Polychain as a Strategic Investor"],
  ["2024-08", "Ritual × Nillion: Decentralized, Blind Inference"],
  ["2024-08", "Introducing Ritual Altar"],
  ["2024-10", "Ritual × StarkWare"],
  ["2024-11", "Ritual × Arbitrum"],
  ["2024-11", "Model and Data Watermarking"],
  ["2024-11", "Ritual × Arweave"],
  ["2024-11", "vTune: Verifiable Fine-Tuning for LLMs"],
  ["2024-11", "Welcoming our first Apostles"],
  ["2024-11", "Resonance: A Market Mechanism"],
  ["2024-11", "The Resonance Mechanism and its Properties"],
  ["2025-05", "Privacy Challenges in the Age of Open Weights LLMs"],
  ["2025-05", "Breaking Permutation Security in LLM Inference"],
  ["2025-07", "Cascade: Token-Sharded Private LLM Inference"],
  ["2025-08", "Introducing Ritual Interns"],
  ["2025-11", "Markets for Decentralized Computation"],
];
// Research papers (ritual.net/research, all four verticals, de-duplicated). post: true = it also got a blog post.
const PAPERS = [
  ["2024-11", "vTune: Verifiable Fine-Tuning for LLMs Through Backdooring", "NeurIPS 2024 Workshop", true],
  ["2024-11", "Model and Data Watermarking", "", true],
  ["2024-11", "Resonance: A Market Mechanism for Heterogeneous Computation", "", true],
  ["2024-11", "The Resonance Mechanism and its Properties", "", true],
  ["2025-05", "Breaking Permutation Security in LLM Inference", "ICML 2025", true],
  ["2025-05", "Privacy Challenges in the Age of Open Weights LLMs", "", true],
  ["2025-05", "Towards Anonymous Neural Network Inference", "", false],
  ["2025-05", "On Incentivizing Anonymous Participation", "", false],
  ["2025-07", "Cascade: Token-Sharded Private LLM Inference", "ICML 2025", true],
  ["2025-11", "Markets for Decentralized Computation", "", true],
  ["2025-12", "Global Resolution: Optimal Multi-Draft Speculative Sampling", "ICLR 2026 · Oral", false],
  ["2025-12", "Knowing What You Know Is Not Enough", "", false],
  ["2026-01", "The Monotone Priority System", "EC 2026", false],
  ["2026-02", "Privacy-Preserving Mechanisms Enable Cheap Verifiable Inference of LLMs", "", false],
  ["2026-02", "Greedy Multi-Path Block Verification", "", false],
  ["2026-02", "Dynamic Delayed Tree Expansion", "", false],
  ["2026-04", "Capacity oracles", "", false],
  ["2026-04", "Superposition of Execution Models", "", false],
  ["2026-04", "Inclusion and Exclusion Guarantees", "", false],
  ["2026-04", "Application-Defined Ordering Guarantees", "", false],
  ["2026-04", "Verifiable Computation with Distributed Proving and Verification", "", false],
  ["2026-04", "Extended External Validity", "", false],
  ["2026-04", "Multi-System Verification Model", "", false],
  ["2026-04", "Symphony: Execution-Aware Consensus", "", false],
  ["2026-05", "Adversarial Procurement in Blockchains", "", false],
  ["2026-08", "Answering At Any Cost: Frontier LLMs Are Consequence-Insensitive", "NeurIPS 2026", false],
  ["2026-08", "Pinocchio: Estimating the Uncertainty of Black-Box LLMs", "COLM 2026", false],
  ["2026-08", "Optimal, Multi-Unit Auctions with Collusion", "", false],
];
const LAST_POST = "2025-11";
const SINCE = PAPERS.filter((p) => p[0] > LAST_POST);
const BEFORE = PAPERS.filter((p) => p[0] <= LAST_POST);
const BEFORE_POSTED = BEFORE.filter((p) => p[3]).length;

// Posts drafted from each paper's own abstract (arXiv). "abs" = first lines of their abstract.
const DRAFTS = [
  {
    img: "img/p-knowing-what-you-know.webp", date: "Dec 2025", venue: "", tag: "Artificial Intelligence",
    title: "Knowing What You Know Is Not Enough", href: "https://arxiv.org/abs/2511.13240",
    head: "An AI can say it's sure, then act like it isn't",
    abs: "We uncover a significant action-belief gap: LLMs frequently take actions that contradict their elicited confidences.",
    plain: "Ask a model how sure it is, then watch what it does. The two often don't match. Models bet against answers they called confident, skip looking things up when they're unsure, and drop right answers when a user pushes back. Better-calibrated models aren't always more consistent. For agents that act on their own, that gap matters more than the confidence score.",
  },
  {
    img: "img/p-global-resolution.webp", date: "Dec 2025", venue: "ICLR 2026 · Oral", tag: "Artificial Intelligence",
    title: "Global Resolution", href: "https://arxiv.org/abs/2511.15898",
    head: "Faster AI answers, with the exact same answers",
    abs: "We reduce the exponentially large OTLP to a convex optimization problem in at most V variables.",
    plain: "A small, cheap model guesses the next few words and the big model only checks them. With several guesses at once, finding the best way to check was a math problem far too big to solve. This paper shrinks it to one that grows only with the size of the vocabulary, so the best rule can actually be computed, and the big model's output stays exactly the same.",
  },
  {
    img: "img/p-privacy-verifiable.webp", date: "Feb 2026", venue: "", tag: "Cryptography",
    title: "Privacy-Preserving Mechanisms Enable Cheap Verifiable Inference of LLMs", href: "https://arxiv.org/abs/2602.17223",
    head: "How do you know they ran the model you paid for?",
    abs: "Given a method for performing private LLM inference, one can obtain forms of verified inference at marginal extra cost.",
    plain: "When someone else hosts a big model for you, they could quietly swap in a cheaper one. Zero-knowledge proofs can catch that, but they're too slow for big models. This paper shows that if the model already runs privately, you get a check almost for free: a few extra tokens of work, with little to no effect on the answer.",
  },
  {
    img: "img/p-monotone-priority.webp", date: "Jan 2026", venue: "EC 2026", tag: "Mechanism Design",
    title: "The Monotone Priority System", href: "https://arxiv.org/abs/2601.20783",
    head: "One simple rule for putting transactions in order",
    abs: "We show that this system is the unique system that satisfies five independent axioms.",
    plain: "Apps on a chain often need their transactions to run in a certain order. Here, developers give each call a priority number, with one rule: a call can't rank above the calls it depends on. Block builders then just sort from high to low. The paper proves this is the only system that meets five fair, independent rules at once.",
  },
  {
    img: "img/p-adversarial-procurement.webp", date: "May 2026", venue: "", tag: "Mechanism Design",
    title: "Adversarial Procurement in Blockchains", href: "https://arxiv.org/abs/2605.05559",
    head: "Paying strangers to do the heavy work",
    abs: "In many regimes, the optimum designates a single, random node as the primary worker and a committee as a fallback.",
    plain: "Some jobs on a chain, like proofs, are expensive to do but cheap to check. So how do you pay strangers to do them when some may be bad actors? The paper weighs what you pay workers against the cost of the job not getting done. Often the best setup is simple: pick one random worker and keep a committee as backup.",
  },
];

const VENUES = ["ICLR 2026 · Oral", "NeurIPS 2026", "COLM 2026", "EC 2026", "ICML 2025", "NeurIPS 2024 Workshop"];

/* ---------- pieces ---------- */
function Logo({ className = "h-7" }) {
  return <img src="img/logo.svg" alt="Ritual" className={"w-auto " + className} />;
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-forest/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#top" className="flex items-center gap-3"><Logo className="h-6 md:h-7" /><span className="hidden border-l border-line pl-3 font-serif text-[17px] text-dim sm:inline">Journal</span></a>
        <nav className="flex items-center gap-1 text-[14px] text-dim">
          <a href="#gap" className="rounded px-3 py-2 transition hover:text-ink">The gap</a>
          <a href="#posts" className="rounded px-3 py-2 transition hover:text-ink">Posts</a>
          <a href="https://ritual.net/research" className="hidden rounded px-3 py-2 transition hover:text-ink md:inline">Research ↗</a>
          <a href="https://ritual.net/blog" className="hidden rounded px-3 py-2 transition hover:text-ink md:inline">Live blog ↗</a>
        </nav>
      </div>
    </header>
  );
}

function KineticLine({ text, delay = 0, className = "" }) {
  return (
    <span className={"block " + className}>
      {text.split(" ").map((w, i) => (
        <motion.span key={i} className="inline-block pr-[0.22em]"
          initial={{ opacity: 0, y: "0.5em", filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease: EASE, delay: delay + i * 0.07 }}>{w}</motion.span>
      ))}
    </span>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 90]);
  const r = useTransform(scrollY, [0, 600], [0, -4]);
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 pb-10 pt-12 md:grid-cols-[1.05fr_1fr] md:px-8 md:pb-24 md:pt-24">
        <div className="relative z-10">
          <Reveal className="mb-6 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[12px] uppercase tracking-[0.14em] text-dim">
            <span className="h-1.5 w-1.5 rounded-full bg-copper" /> ritual.net/blog, reimagined
          </Reveal>
          <h1 className="display text-[clamp(2.7rem,6.4vw,5.6rem)]">
            <KineticLine text="Your research kept shipping." />
            <KineticLine text="Your blog went quiet." delay={0.35} className="text-copper" />
          </h1>
          <Reveal delay={0.7} as="p" className="mt-7 max-w-xl text-[17px] leading-relaxed text-dim md:text-[18px]">
            Ritual has put out <b className="font-medium text-ink">{SINCE.length} papers</b> since the last blog post in November 2025, including an ICLR 2026 oral and papers at NeurIPS, COLM and EC 2026. Not one has a post yet. This is what the blog could look like if each one got a short read in plain words.
          </Reveal>
          <Reveal delay={0.8} className="mt-9 flex flex-wrap gap-x-8 gap-y-4 text-[15px]">
            <a href="#posts" className="border-b border-copper pb-1 text-ink transition hover:text-copper">Read the posts ↓</a>
            <a href="#gap" className="border-b border-line pb-1 text-dim transition hover:border-ink hover:text-ink">See the gap ↓</a>
          </Reveal>
        </div>
        <motion.div style={{ y, rotate: r }} className="relative -mx-5 md:mx-0 md:-mr-24 md:mt-4">
          <motion.img src="img/birds.avif" alt="Ritual's paper birds illustration" className="w-full select-none"
            initial={{ opacity: 0, scale: 1.04, filter: "blur(12px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.2 }} draggable="false" />
        </motion.div>
      </div>
    </section>
  );
}

function Ticker() {
  const items = [...VENUES.map((v) => ({ v, t: PAPERS.find((p) => p[2] === v)?.[1] })), { v: "Symphony", t: "Execution-Aware Consensus" }, { v: "Pinocchio", t: "Uncertainty of Black-Box LLMs" }];
  const row = [...items, ...items];
  return (
    <div className="border-y border-line py-5" aria-label="Where Ritual's papers appeared">
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <div className="marquee flex w-max gap-12">
          {row.map((x, i) => (
            <div key={i} className="flex items-center gap-3 whitespace-nowrap">
              <span className="rounded border border-copper/50 px-2 py-0.5 text-[12px] font-medium tracking-wide text-copper">{x.v}</span>
              <span className="font-serif text-[18px] text-dim">{x.t}</span>
              <Logo className="ml-6 h-3.5 opacity-30" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- the gap: interactive timeline ---------- */
const MONTHS = (() => {
  const out = []; let y = 2023, m = 11;
  while (y < 2026 || (y === 2026 && m <= 12)) { out.push(`${y}-${String(m).padStart(2, "0")}`); m++; if (m > 12) { m = 1; y++; } }
  return out;
})();
const MNAME = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const label = (k) => `${MNAME[+k.slice(5) - 1]} ${k.slice(0, 4)}`;

function Timeline() {
  const [sel, setSel] = useState("2026-04");
  const byMonth = useMemo(() => Object.fromEntries(MONTHS.map((k) => [k, { posts: POSTS.filter((p) => p[0] === k), papers: PAPERS.filter((p) => p[0] === k) }])), []);
  const W = 100 / MONTHS.length;
  const quietStart = MONTHS.indexOf("2025-12");
  const cur = byMonth[sel];
  return (
    <div className="hidden md:block">
      <div className="relative rounded-2xl border border-line bg-panel/60 p-8 grain">
        <div className="mb-6 flex items-center gap-6 text-[13px] text-dim">
          <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-copper" /> Blog post</span>
          <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm bg-ink" /> Research paper</span>
          <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm bg-ink/50" /> Paper that got a post</span>
          <span className="ml-auto">Hover or tap a month</span>
        </div>
        <div className="relative h-[260px]">
          {/* quiet zone */}
          <motion.div className="absolute inset-y-0 rounded-lg border border-dashed border-copper/40 bg-copper/[0.06]"
            style={{ left: `${quietStart * W}%`, right: 0 }} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.4 }}>
            <span className="absolute left-3 top-3 font-serif text-[20px] text-copper">{SINCE.length} papers · 0 posts</span>
          </motion.div>
          {/* baseline */}
          <div className="absolute inset-x-0 top-1/2 h-px bg-line" />
          {MONTHS.map((k, i) => {
            const d = byMonth[k];
            const on = k === sel;
            return (
              <button key={k} onMouseEnter={() => setSel(k)} onFocus={() => setSel(k)} onClick={() => setSel(k)}
                aria-label={`${label(k)}: ${d.posts.length} posts, ${d.papers.length} papers`}
                className="group absolute inset-y-0 flex flex-col items-center" style={{ left: `${i * W}%`, width: `${W}%` }}>
                <div className="absolute bottom-1/2 mb-2 flex flex-col-reverse items-center gap-1">
                  {d.posts.map((p, j) => (
                    <motion.span key={j} className={"h-2.5 w-2.5 rounded-full bg-copper " + (on ? "" : "opacity-70")}
                      initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.02 * i, ease: EASE }} />
                  ))}
                </div>
                <div className="absolute top-1/2 mt-2 flex flex-col items-center gap-1">
                  {d.papers.map((p, j) => (
                    <motion.span key={j} className={"h-2.5 w-2.5 rounded-sm " + (p[3] ? "bg-ink/50" : "bg-ink") + (on ? "" : " opacity-80")}
                      initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.02 * i, ease: EASE }} />
                  ))}
                </div>
                <span className={"absolute inset-y-0 w-px transition " + (on ? "bg-copper/60" : "bg-transparent group-hover:bg-line")} />
                {k.endsWith("-01") && <span className="absolute -bottom-7 text-[12px] text-faint">{k.slice(0, 4)}</span>}
              </button>
            );
          })}
        </div>
        <div className="mt-12 grid min-h-[132px] grid-cols-[180px_1fr_1fr] gap-6 border-t border-line pt-6">
          <div className="font-serif text-[28px] leading-none">{label(sel)}</div>
          <div>
            <div className="text-[12px] uppercase tracking-[0.12em] text-copper">Blog</div>
            <AnimatePresence mode="wait">
              <motion.ul key={sel + "p"} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-2 space-y-1 text-[14px] text-ink">
                {cur.posts.length ? cur.posts.map((p, j) => <li key={j}>{p[1]}</li>) : <li className="text-faint">No post</li>}
              </motion.ul>
            </AnimatePresence>
          </div>
          <div>
            <div className="text-[12px] uppercase tracking-[0.12em] text-dim">Research</div>
            <AnimatePresence mode="wait">
              <motion.ul key={sel + "r"} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-2 space-y-1 text-[14px] text-ink">
                {cur.papers.length ? cur.papers.map((p, j) => <li key={j}>{p[1]}{p[2] && <span className="ml-2 text-[12px] text-copper">{p[2]}</span>}</li>) : <li className="text-faint">No paper</li>}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function YearBars() {
  const years = ["2023", "2024", "2025", "2026"];
  const max = 16;
  return (
    <div className="space-y-5 md:hidden">
      {years.map((y, i) => {
        const posts = POSTS.filter((p) => p[0].startsWith(y)).length;
        const papers = PAPERS.filter((p) => p[0].startsWith(y)).length;
        return (
          <Reveal key={y} delay={i * 0.05} className="rounded-xl border border-line bg-panel/60 p-4">
            <div className="flex items-baseline justify-between"><span className="font-serif text-[24px]">{y}</span>
              <span className={"text-[13px] " + (y === "2026" ? "text-copper" : "text-dim")}>{papers} papers · {posts} {posts === 1 ? "post" : "posts"}</span></div>
            <div className="mt-3 space-y-1.5">
              <motion.div className="h-2 rounded-full bg-ink" initial={{ width: 0 }} whileInView={{ width: `${(papers / max) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1, ease: EASE }} />
              <motion.div className="h-2 rounded-full bg-copper" initial={{ width: 0 }} whileInView={{ width: posts ? `${(posts / max) * 100}%` : "0.5rem" }} viewport={{ once: true }} transition={{ duration: 1, ease: EASE, delay: 0.1 }} />
            </div>
          </Reveal>
        );
      })}
      <p className="text-[13px] text-faint"><span className="mr-3 inline-block h-2 w-5 rounded-full bg-ink align-middle" />papers <span className="ml-4 mr-3 inline-block h-2 w-5 rounded-full bg-copper align-middle" />blog posts</p>
    </div>
  );
}

function Gap() {
  return (
    <section id="gap" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 md:px-8 md:py-28">
      <div className="grid gap-10 md:grid-cols-[1fr_1.1fr] md:items-end">
        <Reveal as="h2" className="h2 text-[clamp(2.1rem,4.4vw,3.6rem)]">Until late 2025, a paper usually came with a post.</Reveal>
        <Reveal delay={0.08} className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-line p-5">
            <div className="font-serif text-[clamp(2.4rem,5vw,3.6rem)] leading-none tabnum">{BEFORE_POSTED}<span className="text-faint"> of {BEFORE.length}</span></div>
            <p className="mt-2 text-[14px] text-dim">papers up to Nov 2025 got their own blog post</p>
          </div>
          <div className="rounded-2xl border border-copper/50 bg-copper/[0.06] p-5">
            <div className="font-serif text-[clamp(2.4rem,5vw,3.6rem)] leading-none text-copper tabnum">0<span className="text-copper/50"> of {SINCE.length}</span></div>
            <p className="mt-2 text-[14px] text-dim">papers since then have one</p>
          </div>
        </Reveal>
      </div>
      <div className="mt-12"><Timeline /><YearBars /></div>
      <Reveal as="p" className="mt-6 text-[13px] text-faint">Counted from ritual.net/blog and the four ritual.net/research pages on 8 Dec 2026. A paper listed under two research areas is counted once.</Reveal>
    </section>
  );
}

/* ---------- drafted posts ---------- */
function PostCard({ d, i }) {
  const [plain, setPlain] = useState(true);
  return (
    <article className="group flex h-full w-[86vw] shrink-0 flex-col overflow-hidden rounded-2xl border border-line bg-panel/70 transition hover:border-copper/40 md:w-auto">
      <div className="relative aspect-[1200/850] overflow-hidden">
        <img src={d.img} alt={`Cover of ${d.title}`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
        {d.venue && <span className="absolute bottom-3 left-3 rounded bg-forest/90 px-2 py-1 text-[12px] font-medium text-copper">{d.venue}</span>}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="text-[12px] uppercase tracking-[0.12em] text-faint">{d.date} · {d.tag}</div>
        <h3 className="mt-2 font-serif text-[25px] leading-[1.1] tracking-[-0.02em]">{d.head}</h3>
        <div className="mt-4 inline-flex self-start rounded-full border border-line p-0.5 text-[12px]" role="tablist">
          {[["Plain words", true], ["Abstract", false]].map(([t, v]) => (
            <button key={t} role="tab" aria-selected={plain === v} onClick={() => setPlain(v)}
              className={"rounded-full px-3 py-1 transition " + (plain === v ? "bg-ink text-forest" : "text-dim hover:text-ink")}>{t}</button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.p key={plain ? "p" : "a"} initial={{ opacity: 0, filter: "blur(6px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }} className={"mt-4 flex-1 text-[15px] leading-relaxed " + (plain ? "text-ink/90" : "font-serif italic text-dim")}>
            {plain ? d.plain : `“${d.abs}”`}
          </motion.p>
        </AnimatePresence>
        <a href={d.href} className="mt-5 border-t border-line pt-4 text-[14px] text-dim transition hover:text-copper">{d.title} <span aria-hidden>↗</span></a>
      </div>
    </article>
  );
}

function Posts() {
  const rest = SINCE.filter((p) => !DRAFTS.some((d) => p[1].startsWith(d.title.split(":")[0])));
  return (
    <section id="posts" className="scroll-mt-20 border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
          <Reveal as="h2" className="h2 text-[clamp(2.1rem,4.4vw,3.6rem)]">Five posts, drafted from your own abstracts.</Reveal>
          <Reveal delay={0.06} as="p" className="text-[16px] leading-relaxed text-dim">Each card has a headline a developer would click, a plain-words version, and the original abstract one tap away. The covers are the ones already on ritual.net.</Reveal>
        </div>
      </div>
      <p className="mt-8 px-5 text-[13px] text-faint md:hidden">Swipe for all five posts →</p>
      <Reveal className="snap-x-strip mt-4 flex scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 md:mx-auto md:mt-12 md:grid md:max-w-7xl md:grid-cols-3 md:gap-6 md:overflow-visible md:px-8">
        {DRAFTS.map((d, i) => <PostCard key={d.title} d={d} i={i} />)}
        <div className="flex w-[86vw] shrink-0 flex-col rounded-2xl border border-dashed border-line p-6 md:w-auto">
          <div className="text-[12px] uppercase tracking-[0.12em] text-copper">Still waiting for a post</div>
          <ul className="mt-4 flex-1 space-y-2.5 text-[14px] text-dim">
            {rest.map((p) => <li key={p[1]} className="flex gap-3"><span className="w-16 shrink-0 text-faint tabnum">{label(p[0])}</span><span className="text-ink/85">{p[1]}{p[2] && <span className="ml-2 text-[12px] text-copper">{p[2]}</span>}</span></li>)}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

function BeforeAfter() {
  const [v, setV] = useState(50);
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
      <Reveal as="h2" className="h2 max-w-3xl text-[clamp(2rem,4vw,3.2rem)]">ritual.net/blog today vs. this version</Reveal>
      <Reveal delay={0.06} as="p" className="mt-3 max-w-2xl text-dim">Drag the handle. Left is the live blog, right is the concept.</Reveal>
      <Reveal delay={0.1} className="relative mt-8 overflow-hidden rounded-2xl border border-line">
        <img src="img/after.png" alt="Ritual Journal concept" className="block w-full select-none" draggable="false" />
        <img src="img/before.png" alt="ritual.net/blog today" className="absolute inset-0 block h-full w-full select-none object-cover object-top" draggable="false"
          style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }} />
        <div className="pointer-events-none absolute inset-y-0" style={{ left: `${v}%` }}>
          <div className="absolute inset-y-0 -ml-px w-0.5 bg-copper" />
          <div className="absolute top-1/2 -ml-5 -mt-5 grid h-10 w-10 place-items-center rounded-full bg-copper text-forest shadow-lg">⇆</div>
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-forest/90 px-3 py-1 text-[12px] font-medium text-ink">Live today</span>
        <span className="absolute right-3 top-3 rounded-full bg-copper px-3 py-1 text-[12px] font-medium text-forest">Concept</span>
        <input type="range" min="0" max="100" value={v} onChange={(e) => setV(+e.target.value)} aria-label="Compare before and after"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
      </Reveal>
      <Reveal delay={0.12} className="mt-10 grid gap-4 md:grid-cols-3">
        {[
          ["The newest post is from Nov 2025", "The blog opens on “Markets for Decentralized Computation”. Everything since, from the ICLR oral to Symphony, lives only as PDFs."],
          ["The new story has no post yet", "The homepage now says Ritual lets an AI be a company of its own. No post explains that idea or the three demos under it."],
          ["Each paper gets a way in", "A headline, a plain-words version and the abstract, so a developer or investor can tell in ten seconds why the paper matters."],
        ].map(([t, d]) => (
          <div key={t} className="rounded-2xl border border-line p-6">
            <h3 className="font-serif text-[21px] leading-tight">{t}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-dim">{d}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

function Cta() {
  return (
    <section className="px-5 pb-20 md:px-8">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-line">
        <img src="img/glyph.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="relative px-6 py-14 text-center md:py-20">
          <h2 className="h2 mx-auto max-w-3xl text-[clamp(2.2rem,5vw,4rem)]">Eighteen papers. <span className="text-copper">Eighteen stories.</span></h2>
          <p className="mx-auto mt-4 max-w-xl text-[17px] text-dim">I'm Dhruv Paleja. I applied for Frontend Engineer and the Software Engineer Intern role at Ritual. I build pages like this one (React, Tailwind, motion) and write the plain-words version.</p>
          <div className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <a href="mailto:chindhru@gmail.com?subject=Ritual%20Journal" className="flex-1 rounded-full bg-copper py-4 text-[16px] font-medium text-forest transition hover:-translate-y-0.5">Write to Dhruv</a>
            <a href="https://ritual.net/blog" className="flex-1 rounded-full border border-line py-4 text-[16px] font-medium transition hover:border-ink">See the live blog ↗</a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 text-[14px] text-dim md:flex-row md:items-center md:justify-between md:px-8">
        <Logo className="h-6" />
        <p>Paper titles, covers, logo and illustration from ritual.net. Plain-words drafts by Dhruv, from each paper's abstract.</p>
      </div>
      <p className="border-t border-line py-4 text-center text-[12px] text-faint">Unsolicited concept by Dhruv Paleja · not Ritual's official site</p>
    </footer>
  );
}

export default function App() {
  useLenis();
  return (
    <>
      <div className="bg-copper py-1.5 text-center text-[12px] font-medium text-forest">Concept by Dhruv Paleja · not Ritual's official site</div>
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Gap />
        <Posts />
        <BeforeAfter />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
