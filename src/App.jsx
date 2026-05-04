import { useEffect, useState } from 'react';

const timeline = [
  {
    phase: 'build',
    when: 'May 2026',
    what: 'Foundation',
    title: 'Set up the engine',
    detail: 'NeetCode 150 (problems 1–40). Resume rewrite in impact format. Polish lane-detection README with metrics, demo GIF, and failure modes. Start STAR story doc.',
    extras: [
      'Set up LC account, premium optional until August',
      'Resume reviewed by 2+ senior engineers / r/cscareerquestions',
      'Lane-detection project: add IoU eval on held-out set, write 200-word README, embed demo GIF',
      'Brainstorm raw STAR material: pick 8–10 stories from your 2 YoE',
      'Patterns to cover: arrays/hashing, two pointers, sliding window',
    ],
  },
  {
    phase: 'build',
    when: 'June 2026',
    what: 'Patterns',
    title: 'Build pattern fluency',
    detail: 'NeetCode 150 (41–100). Karpathy "Zero to Hero" videos 1–4. ML fundamentals review using Chip Huyen\'s interview book. Identify 2 referrers per top company on LinkedIn.',
    extras: [
      'Patterns: stack, binary search, linked list, trees, tries',
      'Karpathy: micrograd → makemore → bigram → MLP',
      'ML topics: bias-variance, regularization, gradient descent, common algos',
      "LinkedIn outreach: warm connections first (alumni, friends' siblings), don't spray-and-pray",
      'Build company tracker spreadsheet (deadlines, status, referrals)',
    ],
  },
  {
    phase: 'build',
    when: 'July 2026',
    what: 'Project + LC',
    title: 'Ship project #2',
    detail: 'Finish NeetCode 150. Start NeetCode 250. Build second project (nanoGPT reproduction or systems-flavored). SQL + pandas drills. First mock interviews on Pramp.',
    extras: [
      'Patterns: heap, backtracking, graphs (BFS/DFS), 1D DP',
      'Project #2 options: nanoGPT reproduction, distributed KV store, query optimizer, fine-tuned LLM for specific task',
      'SQL: StrataScratch + DataLemur, focus on window functions and CTEs',
      'Pandas: groupby, merge, pivot, time series resampling',
      'Pramp: 4–6 mocks. Expect to bomb the first 2.',
    ],
  },
  {
    phase: 'apply',
    when: 'August 2026',
    what: 'Apps open',
    title: 'Apply day-one to Google, Meta, Amazon',
    detail: 'Two resume versions ready (SWE + MLE). Submit to Google, Meta, Amazon, Microsoft as portals open. Big 4 AI/ML tracks (EY, Deloitte). Request referrals before applying. 2 LC/day minimum.',
    extras: [
      'Patterns: 2D DP, greedy, intervals, bit manipulation',
      'Refresh referrers — many will know about openings before public posting',
      'Apply within 48 hours of posting; FAANG fills intern reqs fast',
      'Track every application, OA, response in your spreadsheet',
      'Continue Karpathy series, finish if not already done',
    ],
  },
  {
    phase: 'apply',
    when: 'September 2026',
    what: 'Wave 2',
    title: 'Apple, Stripe, Databricks, banks',
    detail: 'Apple opens (team-by-team). Stripe, Databricks, Snowflake, Anthropic. JPMorgan, Capital One, Goldman ML tracks. Mid-size tech (Spotify, DoorDash, Pinterest). OA prep ramps up.',
    extras: [
      'Apple: target specific teams via LinkedIn outreach, not just generic SWE pool',
      'OAs: Karat-style timed assessments — practice Codility and HackerRank style',
      'Banks recruit early — JPM Sophomore programs often close in October',
      'Anthropic and OpenAI: high bar but worth the application; expect ML focus',
      'First phone screens may start landing — keep behavioral sharp',
    ],
  },
  {
    phase: 'interview',
    when: 'Oct — Nov 2026',
    what: 'Loops',
    title: 'OAs and onsites',
    detail: 'Phone screens and virtual onsites. Hard mediums and easy hards. interviewing.io paid mocks (worth it for 2–3 sessions). Behavioral drilling. Late-wave apps to Microsoft, smaller fortune 500, startups.',
    extras: [
      '2–3 paid mocks with FAANG engineers before first onsite',
      'Behavioral: rehearse all 8 STAR stories aloud, time to 90 sec each',
      'Amazon: drill the 16 Leadership Principles with story map',
      'Meta: LC Premium "Facebook tagged, last 6 months" — heavy ROI',
      "Save energy: don't schedule 3 onsites in one week",
    ],
  },
  {
    phase: 'interview',
    when: 'Dec 2026 — Feb 2027',
    what: 'Decisions',
    title: 'Offers and team match',
    detail: 'Google team matching. Apple team interviews. Compare offers. Late-cycle apps if needed (March is last call). Continue LC in case of late opportunities or full-time spillover.',
    extras: [
      'Google team match: be selective — team matters more than the brand',
      'Apple: hiring manager fit can swing the loop more than at Google',
      'Negotiate intern offers — even small bumps signal you take this seriously',
      "Don't accept too fast if multiple loops still pending",
      'Backup wave: Salesforce, Adobe, Oracle, Cisco, smaller startups',
    ],
  },
  {
    phase: 'execute',
    when: 'Mar — May 2027',
    what: 'Pre-intern',
    title: 'Skill up for the role',
    detail: "Learn the team's stack before day one. Read internal-style docs. For ML role: brush up on PyTorch and training infra. Network with future teammates over coffee chats.",
    extras: [
      'Ask onboarding contact for pre-reads or codebase context',
      "Brush up on the team's primary language if it's new to you",
      'If MLE: PyTorch + Hugging Face + basic distributed training concepts',
      'Continue light LC (full-time recruiting starts July of intern summer)',
      'Take some downtime — burnout going into the internship hurts conversion',
    ],
  },
  {
    phase: 'execute',
    when: 'Summer 2027',
    what: 'Convert',
    title: 'Ship, scope, network',
    detail: 'Deliver a clear, measurable project. Get coffee with 10+ people across teams. Ask for return offer mid-summer. Strong perf review = full-time pipeline.',
    extras: [
      'Week 1: clarify project scope and success criteria with manager — write it down',
      'Mid-summer check-in: explicitly ask "what would make this internship a strong return offer?"',
      'Coffee chats: 2/week, especially senior engineers and adjacent teams',
      'Document your work as you go — final presentation matters',
      'Apply for full-time / next-summer reqs in parallel as backup',
    ],
  },
];

const tiers = [
  {
    cls: '',
    tag: 'Tier 1 — primary',
    title: 'Top FAANG, apply day-one',
    companies: 'Google, Apple, Meta, Microsoft, Amazon, Anthropic, OpenAI',
  },
  {
    cls: 't2',
    tag: 'Tier 2 — strong brands',
    title: 'High-prestige, real engineering',
    companies: 'Stripe, Databricks, Snowflake, Nvidia, Scale AI, Hugging Face, Figma, Notion, Airbnb, Uber',
  },
  {
    cls: 't3',
    tag: 'Tier 3 — MLE-friendly',
    title: 'Sophomore MLE/DS-intern realistic',
    companies: 'Spotify, DoorDash, Pinterest, Instacart, Roblox, JPMorgan, Capital One, Goldman Sachs, Two Sigma, Jane Street',
  },
  {
    cls: 't4',
    tag: 'Tier 4 — broaden the funnel',
    title: 'Solid name, easier yield',
    companies: 'Salesforce, Adobe, Oracle, Cisco, IBM, EY, Deloitte, PwC, KPMG, Accenture (AI tracks), Bloomberg',
  },
];

const youtubeResources = [
  { tag: 'LeetCode', name: 'NeetCode', url: 'https://www.youtube.com/c/neetcode', desc: 'Best LC explanations on the internet. Use roadmap on neetcode.io.' },
  { tag: 'ML', name: 'Andrej Karpathy — Zero to Hero', url: 'https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ', desc: 'Build neural nets from scratch. Non-negotiable for any MLE prep.' },
  { tag: 'ML', name: '3Blue1Brown', url: 'https://www.youtube.com/c/3blue1brown', desc: 'Linear algebra and neural net intuition through animation.' },
  { tag: 'ML', name: 'Umar Jamil', url: 'https://www.youtube.com/@umarjamilai', desc: 'Implements papers from scratch (LLaMA, Stable Diffusion).' },
  { tag: 'ML', name: 'Yannic Kilcher', url: 'https://www.youtube.com/c/YannicKilcher', desc: 'Paper walkthroughs to stay current with research.' },
  { tag: 'Career', name: 'Clément Mihailescu', url: 'https://www.youtube.com/channel/UCaO6VoaYJv4kS-TQO_M-N_g', desc: 'AlgoExpert founder — career strategy, less filler than most.' },
  { tag: 'Systems', name: 'Jon Gjengset', url: 'https://www.youtube.com/c/JonGjengset', desc: 'Rust + systems thinking, great for low-level instincts.' },
  { tag: 'CP', name: 'Rachit Jain', url: 'https://www.youtube.com/c/RachitJain', desc: 'Sharper for harder LC problems and competitive programming.' },
];

const bookResources = [
  { tag: 'Free PDF', name: 'Chip Huyen — ML Interviews Book', desc: 'Standard MLE prep. Read before any ML interview.' },
  { tag: 'Free PDF', name: 'ISLR (Intro to Statistical Learning)', desc: "Foundational ML reference. Skim, don't read cover-to-cover." },
  { tag: 'Practice', name: 'Pramp', desc: 'Free peer-to-peer mock interviews.' },
  { tag: 'Practice (paid)', name: 'interviewing.io', desc: 'Mocks with actual FAANG engineers. 2–3 sessions worth it.' },
  { tag: 'SQL/DS', name: 'StrataScratch + DataLemur', desc: 'SQL and pandas drills for MLE/DS coding rounds.' },
  { tag: 'Reference', name: 'System Design Primer (GitHub)', desc: 'Free system design overview — light reading for late prep.' },
];

const checklistItems = [
  { key: 'c1', label: 'Resume rewritten in impact format, reviewed by 2+ senior engineers' },
  { key: 'c2', label: 'Two resume versions: SWE-flavored and MLE-flavored' },
  { key: 'c3', label: 'Lane detection project: README with metrics, demo GIF, failure cases' },
  { key: 'c4', label: 'Project #2 shipped with writeup' },
  { key: 'c5', label: '200+ LeetCode problems solved, mostly mediums comfortable' },
  { key: 'c6', label: '8 STAR stories drafted and rehearsed aloud' },
  { key: 'c7', label: 'Company tracker spreadsheet with 40+ targets and deadlines' },
  { key: 'c8', label: 'Identified 1–2 potential referrers per tier-1 company' },
  { key: 'c9', label: 'LinkedIn polished — projects, skills, recent experience' },
  { key: 'c10', label: 'GitHub cleaned — pinned repos are the strong projects, READMEs polished' },
  { key: 'c11', label: '3+ Pramp mocks completed' },
  { key: 'c12', label: 'Karpathy "Zero to Hero" series complete' },
];

const interviewCards = [
  {
    title: 'Google',
    items: [
      'Heavy algorithms, loves graphs and DP',
      '2 phone screens → virtual onsite (4–5 rounds)',
      'Team matching after offer',
      'Apply early (Aug)',
    ],
  },
  {
    title: 'Apple',
    items: [
      'Team-by-team, bar varies',
      'Some teams systems-heavy, others classic LC',
      'Hiring manager fit matters more than at Google',
      'Network into specific teams via LinkedIn',
    ],
  },
  {
    title: 'Meta',
    items: [
      'Fast process, very LC-heavy',
      'Specific known question pool',
      'LC tagged "Facebook last 6 months" is gold',
      'Behavioral grew in importance recently',
    ],
  },
  {
    title: 'Amazon',
    items: [
      'Easier technical bar, harder behavioral',
      'Leadership Principles are everything',
      'Map all 8 STAR stories to LPs',
      'Often the fastest offer turnaround',
    ],
  },
  {
    title: 'Microsoft',
    items: [
      'Most reasonable interview process of FAANG',
      'Practical questions, less trick-puzzle',
      "Good fallback that isn't actually a fallback",
      'STCO program for sophomores specifically',
    ],
  },
  {
    title: 'MLE roles (broad)',
    items: [
      'ML fundamentals: bias-variance, regularization, gradients',
      'Applied stats: A/B testing, hypothesis tests',
      'Coding round usually easier than FAANG SWE',
      'Often a take-home or case study',
    ],
  },
];

function MonthRow({ entry }) {
  return (
    <div className="month">
      <div className={`month-label ${entry.phase}`}>
        <p className="when">{entry.when}</p>
        <p className="what">{entry.what}</p>
      </div>
      <div className="month-content">
        <p className="month-title">{entry.title}</p>
        <p className="month-detail">{entry.detail}</p>
        <details className="month-extra">
          <summary>Detail</summary>
          <ul>
            {entry.extras.map((e, i) => <li key={i}>{e}</li>)}
          </ul>
        </details>
      </div>
    </div>
  );
}

function Checklist() {
  const [checked, setChecked] = useState({});

  useEffect(() => {
    const initial = {};
    checklistItems.forEach(({ key }) => {
      try {
        if (localStorage.getItem('roadmap_' + key) === '1') initial[key] = true;
      } catch (e) {}
    });
    setChecked(initial);
  }, []);

  const toggle = (key) => {
    setChecked((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem('roadmap_' + key, next[key] ? '1' : '0');
      } catch (e) {}
      return next;
    });
  };

  return (
    <div className="checklist">
      {checklistItems.map(({ key, label }) => (
        <div className="check-item" key={key} onClick={() => toggle(key)}>
          <input
            type="checkbox"
            id={key}
            checked={!!checked[key]}
            onChange={() => toggle(key)}
            onClick={(e) => e.stopPropagation()}
          />
          <label
            htmlFor={key}
            onClick={(e) => e.stopPropagation()}
            style={checked[key] ? { color: 'var(--ink-3)', textDecoration: 'line-through' } : undefined}
          >
            {label}
          </label>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  return (
    <div className="container">
      <header>
        <p className="eyebrow">Personal roadmap · sophomore year</p>
        <h1>SWE + MLE recruiting roadmap</h1>
        <p className="subtitle">
          From May 2026 through summer 2027 internship. Targets: FAANG SWE (especially Apple, Google) and name-brand MLE. Built around the lane-detection vision project as the lead portfolio piece.
        </p>
        <div className="meta">
          <span><strong>Window:</strong> May 2026 — Aug 2027</span>
          <span><strong>Critical phase:</strong> Aug — Nov 2026</span>
          <span><strong>Last updated:</strong> May 3, 2026</span>
        </div>
      </header>

      <nav className="toc">
        <a href="#timeline">Timeline</a>
        <a href="#leetcode">LeetCode plan</a>
        <a href="#companies">Target companies</a>
        <a href="#resources">Resources</a>
        <a href="#checklist">Pre-application checklist</a>
        <a href="#interviews">Interview prep</a>
      </nav>

      <section id="overview">
        <h2>The numbers</h2>
        <div className="stats">
          <div className="stat">
            <p className="stat-label">LeetCode goal</p>
            <p className="stat-value">300+</p>
          </div>
          <div className="stat">
            <p className="stat-label">Apps to send</p>
            <p className="stat-value">40+</p>
          </div>
          <div className="stat">
            <p className="stat-label">Strong projects</p>
            <p className="stat-value">2</p>
          </div>
          <div className="stat">
            <p className="stat-label">STAR stories</p>
            <p className="stat-value">8</p>
          </div>
        </div>
        <div className="callout">
          <p className="callout-label">Critical path</p>
          <p>The single highest-leverage thing between now and August is consistent LeetCode. Everything else compounds — the LC grind is the floor.</p>
        </div>
      </section>

      <section id="timeline">
        <h2>Month-by-month timeline</h2>
        <div className="legend">
          <span className="legend-item"><span className="swatch" style={{ background: '#ede9fe' }}></span>Build</span>
          <span className="legend-item"><span className="swatch" style={{ background: '#fef3c7' }}></span>Apply</span>
          <span className="legend-item"><span className="swatch" style={{ background: '#d1fae5' }}></span>Interview</span>
          <span className="legend-item"><span className="swatch" style={{ background: '#e5e7eb' }}></span>Execute</span>
        </div>
        <div className="timeline">
          {timeline.map((entry, i) => <MonthRow key={i} entry={entry} />)}
        </div>
      </section>

      <section id="leetcode">
        <h2>LeetCode plan</h2>
        <p>Goal: 300+ problems by August, with patterns internalized — not just solved-and-forgotten. Cadence: 2 problems/day weekdays, 4–5 on weekends.</p>

        <div className="card-grid">
          <div className="card">
            <h4>Phase 1 — May to July</h4>
            <ul>
              <li>NeetCode 150 (free roadmap)</li>
              <li>Pattern-by-pattern, not random</li>
              <li>Time-box hard problems to 45 min</li>
              <li>Re-solve missed problems 3 days later</li>
            </ul>
          </div>
          <div className="card">
            <h4>Phase 2 — August onward</h4>
            <ul>
              <li>NeetCode 250 for breadth</li>
              <li>LC Premium for company-tagged questions</li>
              <li>Meta tagged "last 6 months" before any Meta loop</li>
              <li>Mocks on Pramp + interviewing.io</li>
            </ul>
          </div>
        </div>

        <h3>Pattern order (do in batches)</h3>
        <p className="pattern-line">arrays/hashing → two pointers → sliding window → stack → binary search → linked list → trees → tries → heap → backtracking → graphs (BFS/DFS) → 1D DP → 2D DP → greedy → intervals → bit manipulation</p>
      </section>

      <section id="companies">
        <h2>Target companies (40+ apps)</h2>
        {tiers.map((t, i) => (
          <div className="tier" key={i}>
            <div className="tier-header">
              <span className={`tier-tag ${t.cls}`}>{t.tag}</span>
              <p className="tier-title">{t.title}</p>
            </div>
            <p className="tier-companies">{t.companies}</p>
          </div>
        ))}
      </section>

      <section id="resources">
        <h2>Resources</h2>
        <h3>YouTube</h3>
        <div className="resources">
          {youtubeResources.map((r, i) => (
            <div className="resource" key={i}>
              <p className="resource-tag">{r.tag}</p>
              <p className="resource-name">
                {r.url ? (
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="resource-link">{r.name}</a>
                ) : r.name}
              </p>
              <p className="resource-desc">{r.desc}</p>
            </div>
          ))}
        </div>

        <h3>Books / sites</h3>
        <div className="resources">
          {bookResources.map((r, i) => (
            <div className="resource" key={i}>
              <p className="resource-tag">{r.tag}</p>
              <p className="resource-name">{r.name}</p>
              <p className="resource-desc">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="checklist">
        <h2>Pre-application checklist (finish by August 1)</h2>
        <p className="checklist-hint">Boxes save to your browser. Click anywhere on a row to toggle.</p>
        <Checklist />
      </section>

      <section id="interviews">
        <h2>Interview prep notes by company</h2>
        <div className="card-grid">
          {interviewCards.map((c, i) => (
            <div className="card" key={i}>
              <h4>{c.title}</h4>
              <ul>
                {c.items.map((item, j) => <li key={j}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <footer>
        <p>Built for sophomore year recruiting · keep this as a reference, update as you go</p>
      </footer>
    </div>
  );
}
