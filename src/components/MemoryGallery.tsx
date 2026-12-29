"use client";

import { useMemo, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, Camera, ChevronLeft, ChevronRight, MapPin, Search, X } from "lucide-react";
import type { Memory } from "@/data/memories";

type Props = { memories: Memory[] };

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${value}T12:00:00`));
}

export default function MemoryGallery({ memories }: Props) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<number | null>(null);
  const filtered = useMemo(() => memories.filter((item) =>
    `${item.title} ${item.location ?? ""} ${item.date}`.toLowerCase().includes(query.toLowerCase())
  ).sort((a, b) => b.date.localeCompare(a.date)), [memories, query]);

  const selected = active === null ? null : filtered[active];
  const years = [...new Set(filtered.map((item) => item.date.slice(0, 4)))];

  function move(direction: number) {
    if (active === null || filtered.length === 0) return;
    setActive((active + direction + filtered.length) % filtered.length);
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#top"><span className="brand-mark"><Camera size={17} /></span> moments<span className="brand-period">.</span></a>
        <nav><a href="#memories">Memories</a><a href="#about">About</a></nav>
        <span className="private-label"><span /> Personal archive</span>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">A LITTLE ARCHIVE OF LIFE</p>
          <h1>Life happens.<br /><em>Keep the moments.</em></h1>
          <p className="hero-description">A collection of places, people, and little things worth remembering.</p>
          <a className="explore-link" href="#memories">Explore memories <ArrowDown size={15} /></a>
        </div>
        <div className="hero-note"><span className="note-line" /> <span>PERSONAL PHOTO JOURNAL<br />EST. 2024</span></div>
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
      </section>

      <section className="gallery-section" id="memories">
        <div className="section-heading">
          <div><p className="eyebrow">THE PHOTO JOURNAL</p><h2>Collected moments<span>.</span></h2><p className="section-subtitle">A visual diary, one frame at a time.</p></div>
          <label className="search-box"><Search size={16} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search memories..." /><kbd>⌘ K</kbd></label>
        </div>

        {memories.length === 0 ? (
          <div className="empty-state"><div className="empty-icon"><Camera size={25} /></div><p className="eyebrow">YOUR CANVAS IS READY</p><h3>Your memories will live here.</h3><p>Add photos to <code>public/memories/</code>, then list them in <code>src/data/memories.ts</code>.</p><div className="empty-example"><span>01</span><div><strong>Drop in a photograph</strong><small>JPG, PNG, WebP or AVIF</small></div><ArrowRight size={17} /></div></div>
        ) : filtered.length === 0 ? (
          <div className="no-results">No memories match “{query}”. Try another search.</div>
        ) : (
          <div className="year-groups">
            {years.map((year) => {
              const items = filtered.filter((item) => item.date.startsWith(year));
              return <div className="year-group" key={year}><div className="year-label"><h3>{year}</h3><span>{items.length} {items.length === 1 ? "memory" : "memories"}</span></div><div className="photo-grid">{items.map((item) => <button className="photo-card" key={item.id} onClick={() => setActive(filtered.findIndex((x) => x.id === item.id))}><div className="photo-frame"><img src={item.src} alt={item.title} loading="lazy" /><span className="photo-open">View <ArrowRight size={13} /></span></div><div className="photo-caption"><div><strong>{item.title}</strong><span>{formatDate(item.date)}</span></div>{item.location && <span className="photo-location"><MapPin size={12} />{item.location}</span>}</div></button>)}</div></div>;
            })}
          </div>
        )}
      </section>

      <footer id="about"><a className="brand" href="#top">moments<span className="brand-period">.</span></a><p>Made to remember the little things.</p><span>YOUR PERSONAL PHOTO JOURNAL</span></footer>

      {selected && <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setActive(null)}><button className="lightbox-close" aria-label="Close" onClick={() => setActive(null)}><X /></button><button className="lightbox-arrow lightbox-prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); move(-1); }}><ChevronLeft /></button><div className="lightbox-content" onClick={(e) => e.stopPropagation()}><img src={selected.src} alt={selected.title} /><div className="lightbox-caption"><div><h3>{selected.title}</h3><p>{formatDate(selected.date)}{selected.location ? ` · ${selected.location}` : ""}</p></div><span>{active! + 1} / {filtered.length}</span></div></div><button className="lightbox-arrow lightbox-next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); move(1); }}><ChevronRight /></button></div>}
    </main>
  );
}
