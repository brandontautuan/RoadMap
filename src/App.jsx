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
    milestone: { date: '2026-08-01', label: 'Google applications open' },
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
    milestone: { date: '2026-09-01', label: 'Apple / Stripe / Databricks wave 2 opens' },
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
    milestone: { date: '2026-10-01', label: 'OAs and onsites begin' },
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
    milestone: { date: '2027-06-01', label: 'Internship begins' },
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

const dailyTemplate = [
  {
    title: 'Weekday (post-work, 2–3 hrs)',
    subtitle: 'LC-focused, low cognitive overhead',
    items: [
      'Pattern-matching is doable when tired — use this window for it',
      '2 LC problems (~1 hr)',
      '1 hr ML reading or system design notes',
      'Wind down — protect sleep before next workday',
    ],
  },
  {
    title: 'Weekend (4–6 hrs/day)',
    subtitle: 'Heavy thinking — Karpathy, papers, projects',
    items: [
      'Karpathy video + implementation (~3 hrs)',
      'Project work or system design deep dive',
      '2 LC problems',
      "Once a week: review the week's mistakes",
    ],
  },
];

const dayKeys = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const dailyTasks = {
  Mon: { focus: 'LC + ML', when: 'Evening', tasks: [
    { id: 'lc2', label: '2 LC problems (~1 hr)' },
    { id: 'ml', label: '1 hr ML reading' },
  ]},
  Tue: { focus: 'LC + Sys design', when: 'Evening', tasks: [
    { id: 'lc2', label: '2 LC problems (~1 hr)' },
    { id: 'sysd', label: '1 hr system design notes' },
  ]},
  Wed: { focus: 'LC + ML', when: 'Evening', tasks: [
    { id: 'lc2', label: '2 LC problems (~1 hr)' },
    { id: 'ml', label: '1 hr ML reading' },
  ]},
  Thu: { focus: 'LC + Sys design', when: 'Evening', tasks: [
    { id: 'lc2', label: '2 LC problems (~1 hr)' },
    { id: 'sysd', label: '1 hr system design notes' },
  ]},
  Fri: { focus: 'Review', when: 'Light evening', tasks: [
    { id: 'lc1', label: '1 LC problem' },
    { id: 'review', label: "Review week's mistakes" },
  ]},
  Sat: { focus: 'Karpathy + LC', when: 'Deep block', tasks: [
    { id: 'karpathy', label: 'Karpathy video + implementation (~3 hrs)' },
    { id: 'lc2', label: '2 LC problems' },
  ]},
  Sun: { focus: 'Project + LC', when: 'Deep block', tasks: [
    { id: 'project', label: 'Project work (~3 hrs)' },
    { id: 'lc2', label: '2 LC problems' },
  ]},
};

const phaseHints = {
  foundation: { ml: 'Karpathy makemore / Chip Huyen review', sysd: 'Skim System Design Primer', project: 'Lane detection polish: README, metrics', karpathy: 'Working through videos 1–4' },
  project_lc: { ml: 'Karpathy — building GPT', sysd: 'Pick a system design topic', project: 'Ship project #2', karpathy: 'Finish the playlist' },
  apply: { ml: 'Light ML review', sysd: 'Common system design questions', project: 'Apply to 2 companies today', lc2: '2 LC + 1 OA-style', lc1: '1 LC + apply to 2 companies' },
  interview: { ml: 'Behavioral story drills', sysd: 'Mock system design interview', project: 'Behavioral rehearsal', lc2: '2 company-tagged LC', lc1: '1 company-tagged LC' },
  decisions: { ml: 'Light ML', sysd: 'Light review', project: 'Pre-intern prep' },
};

const phasedFocus = [
  { phase: 'foundation', when: 'May — June', title: 'Foundation', desc: 'NeetCode 150 + Karpathy videos 1–4. Build the rhythm before stakes go up.' },
  { phase: 'project_lc', when: 'July', title: 'Project + LC', desc: 'Finish NeetCode 150, ship project #2, start system design.' },
  { phase: 'apply', when: 'August', title: 'Apply', desc: 'Reduce learning, increase mocks + applications. Two LC/day floor.' },
  { phase: 'interview', when: 'September — November', title: 'Interview', desc: 'LC tagged by company, behavioral drilling, mock onsites.' },
];

const resourceShortcuts = [
  { activity: 'LC problems', name: 'NeetCode roadmap', url: 'https://neetcode.io/roadmap' },
  { activity: 'ML videos', name: 'Karpathy — Zero to Hero', url: 'https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ' },
  { activity: 'ML interviews', name: 'Chip Huyen — ML Interviews Book', url: 'https://huyenchip.com/ml-interviews-book/' },
  { activity: 'System design', name: 'System Design Primer', url: 'https://github.com/donnemartin/system-design-primer' },
  { activity: 'SQL / pandas', name: 'StrataScratch', url: 'https://www.stratascratch.com/' },
  { activity: 'Mocks', name: 'Pramp', url: 'https://www.pramp.com/' },
];

const weeklyIntentions = [
  { key: 'wi_referrer', label: 'Reached out to 1 referrer' },
  { key: 'wi_systems', label: '1 new system design topic studied' },
  { key: 'wi_readme', label: 'Polished one section of project README' },
  { key: 'wi_review', label: "Reviewed last week's mistakes" },
];

const karpathyVideos = [
  { id: 'micrograd', label: 'micrograd' },
  { id: 'makemore1', label: 'makemore (bigram)' },
  { id: 'makemore2', label: 'makemore (MLP)' },
  { id: 'makemore3', label: 'makemore (BatchNorm)' },
  { id: 'makemore4', label: 'makemore (manual backprop)' },
  { id: 'makemore5', label: 'makemore (WaveNet)' },
  { id: 'gpt', label: 'building GPT' },
  { id: 'tokenizer', label: 'tokenizer' },
];

const projectStatuses = [
  { id: 'not_started', label: 'Not started' },
  { id: 'planning', label: 'Planning' },
  { id: 'building', label: 'Building' },
  { id: 'shipped', label: 'Shipped' },
];

function dateKey(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function dayKeyOf(d) {
  const n = d.getDay();
  return n === 0 ? 'Sun' : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][n - 1];
}

function getPhase(date) {
  const d = new Date(date);
  if (d < new Date('2026-07-01')) return 'foundation';
  if (d < new Date('2026-08-01')) return 'project_lc';
  if (d < new Date('2026-09-01')) return 'apply';
  if (d < new Date('2026-12-01')) return 'interview';
  return 'decisions';
}

const phaseLabels = {
  foundation: 'Foundation',
  project_lc: 'Project + LC',
  apply: 'Apply',
  interview: 'Interview',
  decisions: 'Decisions / Pre-intern',
};

const phasePillClass = {
  foundation: 'build',
  project_lc: 'build',
  apply: 'apply',
  interview: 'interview',
  decisions: 'execute',
};

function getMondayOfWeek(d) {
  const m = new Date(d);
  m.setHours(0, 0, 0, 0);
  const day = m.getDay();
  const offset = day === 0 ? -6 : 1 - day;
  m.setDate(m.getDate() + offset);
  return m;
}

function getWeekDates(date = new Date()) {
  const monday = getMondayOfWeek(date);
  return Array.from({ length: 7 }, (_, i) => {
    const dt = new Date(monday);
    dt.setDate(dt.getDate() + i);
    return dt;
  });
}

function nextMilestone(today = new Date()) {
  const t = new Date(today);
  t.setHours(0, 0, 0, 0);
  const candidates = timeline
    .filter((e) => e.milestone)
    .map((e) => ({ date: new Date(e.milestone.date), label: e.milestone.label }))
    .filter((m) => m.date >= t)
    .sort((a, b) => a.date - b.date);
  return candidates[0] || null;
}

function daysBetween(a, b) {
  const ms = b.getTime() - a.getTime();
  return Math.ceil(ms / 86400000);
}

function readLS(key, fallback = null) {
  try {
    const v = localStorage.getItem(key);
    return v === null ? fallback : v;
  } catch {
    return fallback;
  }
}

function writeLS(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}

function useChecked(key, onActivity) {
  const [checked, setChecked] = useState(false);
  useEffect(() => {
    setChecked(readLS(key) === '1');
  }, [key]);
  const toggle = () => {
    setChecked((prev) => {
      const next = !prev;
      writeLS(key, next ? '1' : '0');
      if (next && onActivity) onActivity();
      return next;
    });
  };
  return [checked, toggle];
}

function useCounter(key, initial = 0) {
  const [value, setValue] = useState(initial);
  useEffect(() => {
    const raw = readLS(key);
    if (raw !== null) {
      const n = parseInt(raw, 10);
      if (!Number.isNaN(n)) setValue(n);
    }
  }, [key]);
  const update = (next) => {
    const clamped = Math.max(0, next);
    setValue(clamped);
    writeLS(key, String(clamped));
  };
  return [value, update];
}

function useStringValue(key, initial) {
  const [value, setValue] = useState(initial);
  useEffect(() => {
    const raw = readLS(key);
    if (raw !== null) setValue(raw);
  }, [key]);
  const update = (next) => {
    setValue(next);
    writeLS(key, next);
  };
  return [value, update];
}

function getStreakRaw() {
  const last = readLS('streak_lastDate');
  const count = parseInt(readLS('streak_count', '0'), 10) || 0;
  if (!last) return { count: 0, lastDate: null };
  const today = dateKey(new Date());
  const diff = daysBetween(new Date(last), new Date(today));
  if (diff > 1) return { count: 0, lastDate: last };
  return { count, lastDate: last };
}

function bumpStreak() {
  const today = dateKey(new Date());
  const last = readLS('streak_lastDate');
  let count = parseInt(readLS('streak_count', '0'), 10) || 0;
  if (last === today) return count;
  if (last) {
    const diff = daysBetween(new Date(last), new Date(today));
    count = diff === 1 ? count + 1 : 1;
  } else {
    count = 1;
  }
  writeLS('streak_count', String(count));
  writeLS('streak_lastDate', today);
  return count;
}

function TaskRow({ taskId, dayId, dateK, label, hint, onActivity }) {
  const key = `task_${dateK}_${dayId}_${taskId}`;
  const [checked, toggle] = useChecked(key, onActivity);
  return (
    <div className="task-row" onClick={toggle}>
      <input type="checkbox" checked={checked} onChange={toggle} onClick={(e) => e.stopPropagation()} />
      <div className="task-text">
        <span className={checked ? 'task-done' : ''}>{label}</span>
        {hint && <span className="task-hint"> · {hint}</span>}
      </div>
    </div>
  );
}

function TodayPanel({ today, phase, onActivity }) {
  const dayId = dayKeyOf(today);
  const dateK = dateKey(today);
  const cadence = dailyTasks[dayId];
  const hints = phaseHints[phase] || {};
  const tasks = cadence.tasks;

  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, []);
  const done = tasks.filter((t) => readLS(`task_${dateK}_${dayId}_${t.id}`) === '1').length;
  void tick;

  const total = tasks.length;
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  const handleActivity = () => {
    if (onActivity) onActivity();
    setTick((t) => t + 1);
  };

  return (
    <div className="today-panel">
      <div className="today-header">
        <p className="today-focus">{dayId} · {cadence.focus}</p>
        <p className="today-progress">{done} of {total} done</p>
      </div>
      <div className="progress-bar"><div className="progress-fill" style={{ width: `${pct}%` }} /></div>
      <div className="task-list">
        {tasks.map((t) => (
          <TaskRow
            key={t.id}
            taskId={t.id}
            dayId={dayId}
            dateK={dateK}
            label={t.label}
            hint={hints[t.id]}
            onActivity={handleActivity}
          />
        ))}
      </div>
    </div>
  );
}

function ProgressBar({ value, max }) {
  const pct = max === 0 ? 0 : Math.min(100, Math.round((value / max) * 100));
  return <div className="progress-bar"><div className="progress-fill" style={{ width: `${pct}%` }} /></div>;
}

function CounterRow({ label, storageKey, max, step = 1 }) {
  const [value, setValue] = useCounter(storageKey, 0);
  return (
    <div className="counter-row">
      <div className="counter-label">
        <span>{label}</span>
        <span className="counter-value">{value}{max ? ` / ${max}` : ''}</span>
      </div>
      {max && <ProgressBar value={value} max={max} />}
      <div className="counter-controls">
        <button onClick={() => setValue(value - step)}>−</button>
        <button onClick={() => setValue(value + step)}>+</button>
      </div>
    </div>
  );
}

function KarpathyItem({ id, label }) {
  const [checked, toggle] = useChecked(`karpathy_${id}`);
  return (
    <label className="karpathy-item">
      <input type="checkbox" checked={checked} onChange={toggle} />
      <span className={checked ? 'task-done' : ''}>{label}</span>
    </label>
  );
}

function KarpathyTracker() {
  const done = karpathyVideos.filter((v) => readLS(`karpathy_${v.id}`) === '1').length;
  return (
    <div className="karpathy-tracker">
      <div className="counter-label">
        <span>Karpathy series</span>
        <span className="counter-value">{done} / {karpathyVideos.length}</span>
      </div>
      <div className="karpathy-grid">
        {karpathyVideos.map((v) => <KarpathyItem key={v.id} id={v.id} label={v.label} />)}
      </div>
    </div>
  );
}

function ProjectStatus() {
  const [status, setStatus] = useStringValue('project2_status', 'not_started');
  return (
    <div className="counter-row">
      <div className="counter-label"><span>Project #2</span></div>
      <div className="status-buttons">
        {projectStatuses.map((s) => (
          <button
            key={s.id}
            className={status === s.id ? 'status-active' : ''}
            onClick={() => setStatus(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function TrackersDashboard() {
  return (
    <div className="trackers">
      <CounterRow label="LeetCode problems" storageKey="tracker_lc" max={300} />
      <CounterRow label="Applications sent" storageKey="tracker_apps" max={40} />
      <CounterRow label="Mock interviews" storageKey="tracker_mocks" />
      <ProjectStatus />
      <KarpathyTracker />
    </div>
  );
}

function WeekGrid({ today, phase, onActivity }) {
  const week = getWeekDates(today);
  const todayK = dateKey(today);
  const hints = phaseHints[phase] || {};

  const lastWeek = getWeekDates(new Date(today.getTime() - 7 * 86400000));
  let lastDone = 0;
  let lastTotal = 0;
  lastWeek.forEach((d) => {
    const dk = dateKey(d);
    const dayId = dayKeyOf(d);
    const tasks = dailyTasks[dayId].tasks;
    lastTotal += tasks.length;
    tasks.forEach((t) => {
      if (readLS(`task_${dk}_${dayId}_${t.id}`) === '1') lastDone += 1;
    });
  });
  const lastPct = lastTotal === 0 ? 0 : Math.round((lastDone / lastTotal) * 100);

  return (
    <>
      <div className="week-grid-interactive">
        {week.map((d) => {
          const dayId = dayKeyOf(d);
          const dk = dateKey(d);
          const cadence = dailyTasks[dayId];
          const isToday = dk === todayK;
          return (
            <div className={`day-card${isToday ? ' day-card-today' : ''}`} key={dk}>
              <p className="day">{dayId}</p>
              <p className="day-when">{d.getMonth() + 1}/{d.getDate()}</p>
              <p className="day-focus">{cadence.focus}</p>
              <div className="day-tasks">
                {cadence.tasks.map((t) => {
                  const key = `task_${dk}_${dayId}_${t.id}`;
                  return <DayTask key={t.id} storageKey={key} label={t.label} hint={hints[t.id]} onActivity={onActivity} />;
                })}
              </div>
            </div>
          );
        })}
      </div>
      <p className="week-summary">Last week: {lastDone} / {lastTotal} tasks ({lastPct}%)</p>
    </>
  );
}

function DayTask({ storageKey, label, hint, onActivity }) {
  const [checked, toggle] = useChecked(storageKey, onActivity);
  return (
    <label className="day-task">
      <input type="checkbox" checked={checked} onChange={toggle} />
      <span className={checked ? 'task-done' : ''}>{label}{hint ? ` · ${hint}` : ''}</span>
    </label>
  );
}

function DailyHeader({ today, phase, streak, milestone }) {
  const dayId = dayKeyOf(today);
  const longDate = today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  const days = milestone ? daysBetween(today, milestone.date) : null;
  return (
    <div className="daily-header">
      <div className="daily-header-row">
        <p className="daily-date">{longDate}</p>
        <span className={`phase-pill ${phasePillClass[phase]}`}>{phaseLabels[phase]} phase</span>
      </div>
      <div className="daily-header-row daily-header-meta">
        {streak > 0 && <span className="streak">🔥 {streak} day streak</span>}
        {milestone && days !== null && (
          <span className="countdown">{days} {days === 1 ? 'day' : 'days'} until {milestone.label}</span>
        )}
      </div>
    </div>
  );
}

function DailyPlan() {
  const [today] = useState(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  });
  const phase = getPhase(today);
  const milestone = nextMilestone(today);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    setStreak(getStreakRaw().count);
  }, []);

  const onActivity = () => {
    const next = bumpStreak();
    setStreak(next);
  };

  return (
    <section id="daily">
      <h2>Daily plan</h2>
      <DailyHeader today={today} phase={phase} streak={streak} milestone={milestone} />

      <h3>Today</h3>
      <TodayPanel today={today} phase={phase} onActivity={onActivity} />

      <h3>Trackers</h3>
      <TrackersDashboard />

      <div className="callout">
        <p className="callout-label">Don't discount the day job</p>
        <p>Your SWE internship is doing more for you than you think — hands-on system design exposure, real codebase familiarity, and behavioral story material all compound. Don't treat 9–5 as time lost from prep.</p>
      </div>

      <h3>Daily template</h3>
      <div className="card-grid">
        {dailyTemplate.map((d, i) => (
          <div className="card" key={i}>
            <h4>{d.title}</h4>
            <p className="card-sub">{d.subtitle}</p>
            <ul>
              {d.items.map((item, j) => <li key={j}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <h3>This week</h3>
      <p className="pattern-line">~14–18 hrs/week target. Today's column highlighted. Resets each Monday.</p>
      <WeekGrid today={today} phase={phase} onActivity={onActivity} />

      <h3>Weekly intentions</h3>
      <p className="checklist-hint">Genuinely-weekly items that don't fit a daily slot.</p>
      <Checklist items={weeklyIntentions} keyPrefix="weekly_" />

      <h3>Phased focus</h3>
      <div className="phase-grid">
        {phasedFocus.map((p, i) => (
          <div className={`phase-card${p.phase === phase ? ' phase-card-active' : ''}`} key={i}>
            <p className="phase-when">{p.when}</p>
            <p className="phase-title">{p.title}</p>
            <p className="phase-desc">{p.desc}</p>
          </div>
        ))}
      </div>

      <h3>Resource shortcuts</h3>
      <div className="resources">
        {resourceShortcuts.map((r, i) => (
          <div className="resource" key={i}>
            <p className="resource-tag">{r.activity}</p>
            <p className="resource-name">
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="resource-link">{r.name}</a>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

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

function Checklist({ items, keyPrefix = 'roadmap_' }) {
  const [checked, setChecked] = useState({});

  useEffect(() => {
    const initial = {};
    items.forEach(({ key }) => {
      try {
        if (localStorage.getItem(keyPrefix + key) === '1') initial[key] = true;
      } catch (e) {}
    });
    setChecked(initial);
  }, [items, keyPrefix]);

  const toggle = (key) => {
    setChecked((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem(keyPrefix + key, next[key] ? '1' : '0');
      } catch (e) {}
      return next;
    });
  };

  return (
    <div className="checklist">
      {items.map(({ key, label }) => (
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
        <a href="#daily">Daily plan</a>
        <a href="#timeline">Timeline</a>
        <a href="#leetcode">LeetCode plan</a>
        <a href="#companies">Target companies</a>
        <a href="#resources">Resources</a>
        <a href="#checklist">Pre-application checklist</a>
        <a href="#interviews">Interview prep</a>
      </nav>

      <DailyPlan />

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
        <Checklist items={checklistItems} />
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
