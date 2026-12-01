"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Linkedin, Github, MapPin, ChevronDown, Eye, X, ExternalLink, Download, FileText, ShieldCheck } from "lucide-react";
import { profile, experience, projects, skills, certs, education, activities } from "@/lib/data";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

function Spotlight() {
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>(".spot");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", move);
    return () => document.removeEventListener("pointermove", move);
  }, []);
  return null;
}

function Disclosure({ title, meta, open, onToggle, children, small }: {
  title: string; meta?: string; open: boolean; onToggle: () => void; children: React.ReactNode; small?: boolean;
}) {
  return (
    <div className={small ? "border-t border-line first:border-t-0" : "spot relative rounded-lg border border-line bg-white/[0.04] backdrop-blur-sm"}>
      <button
        onClick={onToggle} aria-expanded={open}
        className={`flex w-full items-center justify-between gap-4 text-left ${small ? "py-3" : "px-5 py-4"}`}
      >
        <span className={small ? "font-medium" : "font-display text-lg font-semibold"}>{title}</span>
        <span className="flex items-center gap-3 text-sm text-mute">
          {meta}
          <ChevronDown size={18} className={`transition-transform ${open ? "rotate-180" : ""}`} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }} className="overflow-hidden"
          >
            <div className={small ? "pb-4" : "px-5 pb-5"}>{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Nested list where each row expands on its own */
function Rows({ rows }: { rows: { key: string; title: string; meta?: string; body: React.ReactNode }[] }) {
  const [openKey, setOpenKey] = useState<string | null>(null);
  return (
    <div>
      {rows.map((r) => (
        <Disclosure small key={r.key} title={r.title} meta={r.meta} open={openKey === r.key} onToggle={() => setOpenKey(openKey === r.key ? null : r.key)}>
          {r.body}
        </Disclosure>
      ))}
    </div>
  );
}

export default function Home() {
  const headerWords = ["whoami", "cat certs.txt|grep ISC² CC", "echo CompTIA Security+", "./CISM --status exam_participant"];
  const footerWords = ['echo "Thanks for visiting"', 'echo "Let\'s connect"',];

function Typewriter({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const w = words[i];
    const t = setTimeout(
      () => {
        if (!del && n < w.length) setN(n + 1);
        else if (!del) setDel(true);
        else if (n > 0) setN(n - 1);
        else { setDel(false); setI((i + 1) % words.length); }
      },
      !del && n === w.length ? 1400 : del ? 40 : 80
    );
    return () => clearTimeout(t);
  }, [n, del, i]);
  return (
    <span className="text-ink">
      {words[i].slice(0, n)}
      <span className="animate-pulse text-signal">▍</span>
    </span>
  );
}
  const [section, setSection] = useState<string | null>("experience");
  const [cert, setCert] = useState<{ name: string; file: string } | null>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setCert(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const sections = [
    {
      id: "experience", title: "Experience", meta: `${experience.length} roles`,
      body: (
        <Rows rows={experience.map((e) => ({
          key: e.title, title: `${e.title}, ${e.org}`, meta: e.period,
          body: <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed marker:text-signal">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>,
        }))} />
      ),
    },
    {
      id: "projects", title: "Projects", meta: `${projects.length}`,
      body: (
        <Rows rows={projects.map((p) => ({
          key: p.name, title: p.name, meta: p.year,
          body: (
            <>
              <p className="text-sm leading-relaxed">{p.text}</p>
              <ul className="mt-3 flex flex-wrap gap-2">{p.tags.map((t) => <li key={t} className="rounded bg-white/10 px-2 py-0.5 text-xs text-mute">{t}</li>)}</ul>
            </>
          ),
        }))} />
      ),
    },
    {
      id: "skills", title: "Skills",
      body: (
        <div className="space-y-4">
          {skills.map((s) => (
            <div key={s.group}>
              <p className="mb-2 text-sm font-medium">{s.group}</p>
              <ul className="flex flex-wrap gap-2">{s.items.map((i) => <li key={i} className="rounded-full border border-line px-3 py-1 text-sm">{i}</li>)}</ul>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "education", title: "Education",
      body: (
        <ul className="space-y-3">
          {education.map((e) => (
            <li key={`${e.name}-${e.detail}`} className="text-sm">
              <p className="font-medium">{e.name} <span className="font-normal text-mute">({e.period})</span></p>
              <p className="text-mute">{e.detail}</p>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: "credentials", title: "Certifications", meta: `${certs.length}`,
      body: (
        <>
          <ul className="divide-y divide-line">
            {certs.map((c) => (
              <li key={c.name} className="py-2 text-sm">
                {c.file ? (
                  <button onClick={() => setCert({ name: c.name, file: c.file! })} className="flex w-full items-center justify-between gap-4 text-left hover:text-signal">
                    <span className="flex items-center gap-2"><Eye size={16} className="text-signal" />{c.name}</span>
                    <span className="text-mute">{c.date}</span>
                  </button>
                ) : (
                  <div className="flex justify-between gap-4"><span>{c.name}</span><span className="text-mute">{c.date}</span></div>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-mute">ISACA CISM exam: retake in review (Oct 2026). Training completed.</p>
        </>
      ),
    },
    {
      id: "activities", title: "Activities", meta: `${activities.length}`,
      body: (
        <Rows rows={activities.map((a) => ({ key: a.name, title: a.name, meta: a.year, body: <p className="text-sm leading-relaxed">{a.text}</p> }))} />
      ),
    },
  ];

  const links = [
    { href: `mailto:${profile.email}`, icon: Mail, label: "Email" },
    { href: profile.linkedin, icon: Linkedin, label: "LinkedIn" },
    { href: profile.github, icon: Github, label: "GitHub" },
  ];

  return (
    <>
    <main className="mx-auto grid min-h-screen max-w-5xl gap-6 px-5 py-10 md:grid-cols-[340px_1fr] md:items-start">
      <Spotlight />
      <motion.header
        initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4 md:col-span-2"
      >
        <div className="font-mono text-sm leading-snug">
          <p className="text-blue-500">
            ┌──(<span className="text-sky-400">amir㉿kali</span>)-[<span className="font-bold text-white">~/portfolio</span>]
          </p>
          <p className="text-blue-500">
            └─<span className="text-sky-400">$</span> <Typewriter words={headerWords} />
          </p>
        </div>
        <span className="flex items-center gap-2 rounded-full border border-line bg-white/[0.05] px-3 py-1 text-xs backdrop-blur">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-signal" />
          </span>
          Open to any IT security roles
        </span>
      </motion.header>
      <motion.aside
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        className="spot relative z-10 rounded-lg border border-line bg-white/[0.04] p-6 backdrop-blur md:sticky md:top-10"
      >
        <img
          src={`${base}/Amir Irfan.jpg`} alt={profile.name} onError={(e) => (e.currentTarget.style.display = "none")}
          className="mb-5 h-24 w-24 rounded-full object-cover object-top ring-2 ring-signal shadow-[0_0_32px_rgba(56,225,208,.4)]"
        />
        <h1 className="bg-gradient-to-r from-white via-cyan-200 to-indigo-300 bg-clip-text font-display text-3xl whitespace-nowrap font-bold leading-tight text-transparent">{profile.name}</h1>
        <p className="mt-1 text-signal">{profile.role}</p>
        <p className="mt-2 flex items-center gap-2 text-sm text-mute"><MapPin size={15} />{profile.location}</p>
        <p className="mt-4 text-sm leading-relaxed">{profile.about}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {links.map(({ href, icon: Icon, label }) => (
            <a key={label} href={href} className="flex items-center gap-1.5 rounded border border-line px-3 py-1.5 text-sm transition-colors hover:border-signal hover:bg-signal hover:text-paper">
              <Icon size={15} />{label}
            </a>
          ))}
                </div>
        <p className="mb-2 mt-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-mute">
          <FileText size={14} />Resume
        </p>
        <div className="grid grid-cols-2 gap-2">
          <a
            href={`${base}/resume.pdf`} target="_blank" rel="noreferrer" aria-label="View resume"
            className="flex items-center justify-center gap-2 rounded border border-signal px-3 py-2 text-sm font-semibold text-signal transition-colors hover:bg-signal hover:text-paper"
          >
            <Eye size={16} />View
          </a>
          <a
            href={`${base}/resume.pdf`} download="Amir-Irfan-Resume.pdf" aria-label="Download resume"
            className="flex items-center justify-center gap-2 rounded bg-signal px-3 py-2 text-sm font-semibold text-paper transition-opacity hover:opacity-90"
          >
            <Download size={16} />Download
          </a>
        </div>
      </motion.aside>

      <div className="relative z-10 space-y-3">
        {sections.map((s) => (
          <Disclosure key={s.id} title={s.title} meta={s.meta} open={section === s.id} onToggle={() => setSection(section === s.id ? null : s.id)}>
            {s.body}
          </Disclosure>
        ))}
      </div>

      <AnimatePresence>
        {cert && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={() => setCert(null)}>
            <motion.div role="dialog" aria-modal="true" aria-label={cert.name}
              initial={{ scale: 0.96, y: 12 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 12 }}
              className="flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-line bg-[#0d1424]" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
                <p className="font-display font-semibold">{cert.name}</p>
                <div className="flex items-center gap-3">
                  <a href={`${base}${cert.file}`} target="_blank" rel="noreferrer" aria-label="Open in new tab" className="text-mute hover:text-ink"><ExternalLink size={18} /></a>
                  <button onClick={() => setCert(null)} aria-label="Close" className="text-mute hover:text-ink"><X size={20} /></button>
                </div>
              </div>
              {/\.pdf$/i.test(cert.file)
                ? <iframe src={`${base}${cert.file}`} title={cert.name} className="h-full w-full" />
                : <img src={`${base}${cert.file}`} alt={cert.name} className="h-full w-full object-contain" />}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
         <footer className="relative z-10 mx-auto max-w-5xl px-5 pb-10">
      <div className="border-t border-line pt-6">
        <p className="font-mono text-sm text-mute">
          <span className="text-blue-500">└─</span>
          <span className="text-sky-400">$</span> <Typewriter words={footerWords} />
        </p>
        <p className="mt-4 text-xs text-mute">
          © {new Date().getFullYear()} Amir Irfan Azri · Built with Next.js, Tailwind CSS and Framer Motion · Last updated: Dec 2026
        </p>
      </div>
    </footer>
    </>
  );
}
