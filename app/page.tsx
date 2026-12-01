'use client'
import { useRef, useState } from 'react'
import { useReveal } from '@/lib/useReveal'
import { TLink } from '@/components/Transition'
import Split from '@/components/Split'
import Magnetic from '@/components/Magnetic'
import ProjectMockup from '@/components/ProjectMockup'
import AmbientBackground from '@/components/AmbientBackground'
import { projectsData, STUDENT_INFO, ProjectData } from '@/lib/data'

function ProjectCard({ project, index }: { project: ProjectData; index: number }) {
  const isData = project.projectType === 'data'
  return (
    <div
      className={`group relative flex flex-col justify-between rounded-[2rem] border border-[#e6e0d4] bg-[#fffdfa] p-6 sm:p-8 shadow-sm transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${
        isData ? 'hover:border-[#0284c7]/35' : 'hover:border-[#254a87]/30'
      }`}
    >
      <div>
        {/* Top: Minimalist Browser / Notebook Mockup */}
        <TLink href={`/projects/${project.slug}`} className="block">
          <ProjectMockup project={project} size="sm" />
        </TLink>

        {/* Metadata Bar */}
        <div className="mt-6 flex items-center justify-between border-b border-[#eee8dc] pb-3.5">
          <span
            className={`text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full ${
              isData ? 'text-[#0284c7] bg-[#e0f2fe]' : 'text-[#254a87] bg-[#eaf0fa]'
            }`}
          >
            {project.category}
          </span>
          <span className="font-mono text-xs text-stone-400">
            0{index + 1} // {project.year}
          </span>
        </div>

        {/* Title & Description */}
        <div className="mt-4">
          <TLink href={`/projects/${project.slug}`}>
            <h3
              className={`text-2xl font-bold tracking-tight text-[#1c1917] transition-colors leading-snug ${
                isData ? 'group-hover:text-[#0284c7]' : 'group-hover:text-[#254a87]'
              }`}
            >
              {project.title}
            </h3>
          </TLink>
          <p className="mt-2.5 text-sm leading-relaxed text-stone-600 line-clamp-3">
            {project.desc}
          </p>
        </div>

        {/* Tech stack tags */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 5).map((t) => (
            <span
              key={t}
              className="rounded-lg bg-[#f4efe5] px-2.5 py-1 text-[11px] font-mono text-stone-700"
            >
              {t}
            </span>
          ))}
          {project.stack.length > 5 && (
            <span
              className={`rounded-lg px-2 py-1 text-[11px] font-mono font-semibold ${
                isData ? 'bg-[#e0f2fe] text-[#0284c7]' : 'bg-[#eaf0fa] text-[#254a87]'
              }`}
            >
              +{project.stack.length - 5}
            </span>
          )}
        </div>
      </div>

      {/* Footer with Actions */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#eee8dc] pt-5">
        <div className="max-w-[220px] sm:max-w-[260px]">
          <div className="text-[10px] font-mono uppercase tracking-wider text-stone-400">
            {isData ? 'Peneliti / Tim' : 'Tim Pengembang'}
          </div>
          <div className="text-xs font-bold text-[#1c1917] truncate" title={project.team}>
            {project.team}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {project.liveUrl && (
            <Magnetic strength={0.25}>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#254a87] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#1e3d70]"
                title={`Buka ${isData ? 'aplikasi Streamlit' : 'live website'} ${project.shortTitle}`}
              >
                <span>{isData ? 'Buka Streamlit' : 'Kunjungi Web'}</span>
                <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </Magnetic>
          )}

          <Magnetic strength={0.2}>
            <TLink
              href={`/projects/${project.slug}`}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold shadow-2xs transition-colors ${
                project.liveUrl
                  ? 'border border-[#ded7ca] bg-[#fffdfa] text-stone-700 hover:border-[#cbc3b2] hover:bg-[#f7f3ea]'
                  : 'bg-[#0284c7] text-white hover:bg-[#0369a1] font-bold'
              }`}
            >
              <span>{project.liveUrl ? 'Detail' : 'Lihat Detail & Metrik'}</span>
              <svg className={`h-3.5 w-3.5 ${project.liveUrl ? 'text-stone-400' : 'text-white/90'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
              </svg>
            </TLink>
          </Magnetic>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const root = useRef<HTMLElement>(null)
  const [activeTrack, setActiveTrack] = useState<'all' | 'software' | 'data'>('all')
  useReveal(root)

  const softwareProjects = projectsData.filter((p) => p.projectType === 'software')
  const dataProjects = projectsData.filter((p) => p.projectType === 'data')

  return (
    <main ref={root} className="relative z-10 min-h-screen bg-[#f6f4ee] himsi-grid-bg">
      <AmbientBackground />

      {/* =========================================================================
          HERO SECTION (Bold Julius Marselinus Spotlight)
         ========================================================================= */}
      <section id="home" className="relative px-6 pt-36 pb-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Headline */}
            <div className="lg:col-span-7">
              {/* Badge */}
              <div className="hero-line mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#ded7ca] bg-[#fffdfa]/95 px-4 py-1.5 text-xs font-semibold tracking-wide text-stone-700 shadow-2xs backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#254a87] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#254a87]" />
                </span>
                <span className="font-bold text-[#254a87]">JULIUS MARSELINUS</span>
                <span className="text-stone-300">/</span>
                <span className="text-stone-600">Software & Data Portfolio</span>
              </div>

              {/* Prominent Personal Headline */}
              <div className="space-y-1.5">
                <p className="hero-line text-xs sm:text-sm font-mono font-bold uppercase tracking-[0.22em] text-[#254a87]">
                  Hello, I am
                </p>
                <Split
                  as="h1"
                  mode="load"
                  className="text-4xl font-black tracking-tight text-[#1c1917] sm:text-6xl lg:text-7xl leading-[1.05]"
                >
                  Julius
                </Split>
                <Split
                  as="h1"
                  mode="load"
                  delay={0.08}
                  className="text-4xl font-black tracking-tight text-[#254a87] sm:text-6xl lg:text-7xl leading-[1.05]"
                >
                  Marselinus.
                </Split>
                <div className="pt-2">
                  <p className="hero-line text-lg font-bold text-stone-700 sm:text-2xl tracking-tight">
                    Software Engineer & Data Explorer
                  </p>
                </div>
              </div>

              <p className="hero-line mt-6 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
                Saya merancang dan mengembangkan sistem perangkat lunak yang fungsional, visualisasi data interaktif, serta aktif mendalami machine learning, deep learning, dan pemodelan data terstruktur untuk memecahkan persoalan nyata.
              </p>

              {/* Action Buttons */}
              <div className="hero-line mt-9 flex flex-wrap items-center gap-4">
                <Magnetic strength={0.25}>
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#254a87] px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-[#254a87]/20 transition-all hover:bg-[#1e3d70] hover:shadow-lg"
                  >
                    <span>Lihat Showcase Proyek</span>
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </a>
                </Magnetic>

                <Magnetic strength={0.2}>
                  <a
                    href="#capabilities"
                    className="inline-flex items-center gap-2 rounded-full border border-[#ddd6c8] bg-[#fffdfa] px-7 py-3.5 text-xs font-semibold tracking-wide text-stone-700 shadow-2xs transition-colors hover:border-[#cbc2b2] hover:bg-[#f6f2e8]"
                  >
                    <span>Keahlian & Eksplorasi Data</span>
                  </a>
                </Magnetic>
              </div>
            </div>

            {/* Right Side: Profile & Capabilities Overview Panel */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl border border-[#e7e1d4] bg-[#fffdfa]/95 p-6 sm:p-7 shadow-[0_10px_35px_rgba(40,30,20,0.05)] backdrop-blur-xl">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-[#eee7db] pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#254a87]" />
                    <span className="text-xs font-bold text-[#1c1917]">PROFIL & KOMPETENSI</span>
                  </div>
                  <span className="font-mono text-[10px] font-semibold text-[#254a87] bg-[#eaf0fa] border border-[#254a87]/20 px-2.5 py-0.5 rounded-full">
                    ACTIVE SHOWCASE
                  </span>
                </div>

                {/* Key Metrics */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-[#eae4d7] bg-[#f9f7f1] p-4">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                      Showcase Proyek
                    </div>
                    <div className="mt-1 text-2xl font-black text-[#254a87]">
                      0{projectsData.length} Proyek
                    </div>
                    <div className="mt-0.5 text-[11px] text-stone-500">Software &amp; Data/AI</div>
                  </div>

                  <div className="rounded-2xl border border-[#eae4d7] bg-[#f9f7f1] p-4">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                      Fokus Utama
                    </div>
                    <div className="mt-1 text-2xl font-black text-[#1c1917]">Software</div>
                    <div className="mt-0.5 text-[11px] text-stone-500">& Sistem Terstruktur</div>
                  </div>

                  <div className="rounded-2xl border border-[#eae4d7] bg-[#f9f7f1] p-4">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                      Eksplorasi AI
                    </div>
                    <div className="mt-1 text-2xl font-black text-[#f4512a]">ML & DL</div>
                    <div className="mt-0.5 text-[11px] text-stone-500">Machine & Deep Learning</div>
                  </div>

                  <div className="rounded-2xl border border-[#eae4d7] bg-[#f9f7f1] p-4">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                      Analitik & Data
                    </div>
                    <div className="mt-1 text-2xl font-black text-[#0284c7]">Data Viz</div>
                    <div className="mt-0.5 text-[11px] text-stone-500">& Data Modeling</div>
                  </div>
                </div>

                {/* Tags row */}
                <div className="mt-4 rounded-2xl border border-[#eae4d7] bg-[#f9f7f1] p-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-2">
                    Teknologi & Ranah Eksplorasi
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      'Next.js 16',
                      'TypeScript',
                      'Tailwind CSS',
                      'Laravel 8',
                      'PHP',
                      'MySQL',
                      'Supabase',
                      'PostgreSQL',
                      'Python',
                      'TensorFlow / Keras',
                      'Scikit-Learn',
                      'Pandas & Seaborn',
                      'Data Visualization',
                      'Machine & Deep Learning',
                      'Data Modeling',
                    ].map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-[#ded7c9] bg-[#fffdfa] px-2.5 py-1 text-[11px] font-mono text-stone-700 shadow-2xs"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Quick Info bar */}
                <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#eee7db] text-[11px] text-stone-500">
                  <span className="font-semibold text-stone-700">Julius Marselinus</span>
                  <span className="font-mono text-[#254a87] font-semibold">2026 Ready</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SELECTED PROJECTS SHOWCASE (SEPARATED: SOFTWARE/WEB & DATA/AI)
         ========================================================================= */}
      <section id="projects" className="relative px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          {/* Section Header & Track Filter */}
          <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#254a87] bg-[#eaf0fa] px-3.5 py-1 rounded-full mb-3">
                KARYA &amp; PROYEK NYATA
              </span>
              <Split as="h2" className="text-3xl font-extrabold text-[#1c1917] sm:text-5xl">
                Showcase Proyek Terpilih
              </Split>
              <p className="mt-3 text-sm text-stone-600 max-w-2xl leading-relaxed">
                Dipisahkan berdasarkan dua fokus utama: pengembangan sistem <strong>Software &amp; Web</strong> yang ter-deploy aktif serta riset <strong>Data, Machine Learning &amp; Deep Learning</strong>.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#ded7ca] bg-[#fffdfa] p-1.5 shadow-2xs self-start lg:self-auto">
              {[
                { id: 'all' as const, label: `Semua (${projectsData.length})` },
                { id: 'software' as const, label: `Software & Web (${softwareProjects.length})` },
                { id: 'data' as const, label: `Data & AI (${dataProjects.length})` },
              ].map((tab) => {
                const isActive = activeTrack === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTrack(tab.id)}
                    className={`rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? tab.id === 'data'
                          ? 'bg-[#0284c7] text-white shadow-xs'
                          : 'bg-[#254a87] text-white shadow-xs'
                        : 'text-stone-600 hover:bg-[#f4efe5] hover:text-[#1c1917]'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="space-y-16">
            {/* 1. SOFTWARE & WEB ENGINEERING */}
            {(activeTrack === 'all' || activeTrack === 'software') && (
              <div>
                <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-[#e2dcd0] pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#eaf0fa] text-xs font-mono font-bold text-[#254a87]">
                      01
                    </span>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#1c1917]">
                        Software &amp; Web Engineering
                      </h3>
                      <p className="text-xs text-stone-500">
                        Sistem aplikasi full-stack, arsitektur database terstruktur, dan platform digital aktif.
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#eaf0fa] px-3 py-1 text-[11px] font-mono font-bold text-[#254a87]">
                    0{softwareProjects.length} Platform
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                  {softwareProjects.map((project, idx) => (
                    <ProjectCard key={project.slug} project={project} index={idx} />
                  ))}
                </div>
              </div>
            )}

            {/* 2. DATA SCIENCE, ML & DEEP LEARNING */}
            {(activeTrack === 'all' || activeTrack === 'data') && (
              <div>
                <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-[#e2dcd0] pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#e0f2fe] text-xs font-mono font-bold text-[#0284c7]">
                      02
                    </span>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#1c1917]">
                        Data Science, Machine Learning &amp; Deep Learning
                      </h3>
                      <p className="text-xs text-stone-500">
                        Eksplorasi data, visualisasi statistik, pemodelan time-series, klasifikasi ML, dan audio deep learning.
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#e0f2fe] px-3 py-1 text-[11px] font-mono font-bold text-[#0284c7]">
                    0{dataProjects.length} Riset &amp; Model
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                  {dataProjects.map((project, idx) => (
                    <ProjectCard key={project.slug} project={project} index={idx} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =========================================================================
          CAPABILITIES & EXPLORATIONS (Balanced: Software, Data Viz, ML, Data Modeling)
         ========================================================================= */}
      <section id="capabilities" className="relative px-6 py-24 md:px-12 lg:px-20 bg-[#f0ece1]/70 border-y border-[#e6dfd2]">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#254a87] bg-[#eaf0fa] px-3.5 py-1 rounded-full mb-3">
              KOMPETENSI & EKSPLORASI
            </span>
            <Split as="h2" className="text-3xl font-extrabold text-[#1c1917] sm:text-5xl">
              Keahlian Rekayasa & Eksplorasi Data
            </Split>
            <p className="mt-3 text-sm text-stone-600 max-w-2xl leading-relaxed">
              Menghubungkan rekayasa perangkat lunak dengan analisis data dan machine learning untuk membangun solusi teknologi yang terstruktur, fungsional, dan terukur.
            </p>
          </div>

          {/* Bento Grid: 4 Pillars */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="reveal rounded-3xl border border-[#e6dfd3] bg-[#fffdfa] p-7 shadow-sm transition-all hover:shadow-md flex flex-col justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf0fa] text-[#254a87] mb-5 font-mono text-sm font-bold">
                  01
                </div>
                <h3 className="text-lg font-bold text-[#1c1917]">Software & Systems</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  Pengembangan aplikasi modern end-to-end berbasis Next.js App Router, TypeScript, React, Laravel, dan Tailwind CSS dengan arsitektur modular, efisiensi rendering, dan antarmuka responsif.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#eee7db] text-[11px] font-mono text-[#254a87] font-semibold">
                Next.js · TypeScript · Laravel · REST API
              </div>
            </div>

            <div className="reveal rounded-3xl border border-[#e6dfd3] bg-[#fffdfa] p-7 shadow-sm transition-all hover:shadow-md flex flex-col justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf0fa] text-[#0284c7] mb-5 font-mono text-sm font-bold">
                  02
                </div>
                <h3 className="text-lg font-bold text-[#1c1917]">Data Visualization</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  Merancang dashboard analitik dan visualisasi metrik bisnis interaktif menggunakan Recharts dan komponen chart visual untuk menerjemahkan data mentah menjadi insight operasional yang bernilai.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#eee7db] text-[11px] font-mono text-[#0284c7] font-semibold">
                Recharts · Dashboard Analytics
              </div>
            </div>

            <div className="reveal rounded-3xl border border-[#e6dfd3] bg-[#fffdfa] p-7 shadow-sm transition-all hover:shadow-md flex flex-col justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf0fa] text-[#f4512a] mb-5 font-mono text-sm font-bold">
                  03
                </div>
                <h3 className="text-lg font-bold text-[#1c1917]">ML & Deep Learning</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  Aktif mempelajari dan mengeksplorasi pemodelan machine learning, konsep deep learning, serta implementasi praktis integrasi kecerdasan buatan seperti computer vision dan OCR digitalisasi nota.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#eee7db] text-[11px] font-mono text-[#f4512a] font-semibold">
                Machine Learning · Deep Learning · AI OCR
              </div>
            </div>

            <div className="reveal rounded-3xl border border-[#e6dfd3] bg-[#fffdfa] p-7 shadow-sm transition-all hover:shadow-md flex flex-col justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf0fa] text-[#1c1917] mb-5 font-mono text-sm font-bold">
                  04
                </div>
                <h3 className="text-lg font-bold text-[#1c1917]">Data Modeling & DB</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  Perancangan skema data relasional PostgreSQL & MySQL, pemetaan relasi entitas, normalisasi tabel, penegakan integritas data, dan optimasi query untuk integritas alur transaksi.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#eee7db] text-[11px] font-mono text-[#1c1917] font-semibold">
                PostgreSQL · MySQL · Supabase
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          ABOUT SECTION (Spotlight: Julius Marselinus)
         ========================================================================= */}
      <section id="about" className="relative px-6 py-24 md:px-12 lg:px-20 bg-[#f1eee5] border-y border-[#e6dfd2]">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 md:grid-cols-12 md:items-center">
            {/* Story & Background */}
            <div className="md:col-span-6">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#254a87] bg-[#eaf0fa] px-3.5 py-1 rounded-full mb-3">
                TENTANG SAYA
              </span>
              <Split as="h2" className="text-3xl font-extrabold text-[#1c1917] sm:text-4xl">
                Julius Marselinus
              </Split>
              <p className="reveal mt-5 text-base leading-relaxed text-stone-600">
                Saya adalah seorang software engineer dan tech enthusiast yang senang memecahkan tantangan nyata melalui rekayasa sistem perangkat lunak yang andal dan eksplorasi data yang mendalam.
              </p>
              <p className="reveal mt-3 text-base leading-relaxed text-stone-600">
                Portofolio proyek yang saya bangun mencakup beragam domain fungsional: dari otomatisasi operasional dapur & POS UMKM di <strong>Dapur Twin</strong>, platform event festival berskala nasional dengan 3D Three.js di <strong>ISFEST UMN</strong>, ekosistem kolaborasi riset industri di <strong>BridgeU</strong>, hingga marketplace kerja lepas bertenaga dompet virtual di <strong>GATE</strong>.
              </p>
              <p className="reveal mt-3 text-base leading-relaxed text-stone-600">
                Saya selalu antusias mendalami arsitektur kode modern, visualisasi analitik data, serta teknik machine learning dan deep learning untuk terus menghasilkan solusi perangkat lunak yang berdampak dan berkinerja tinggi.
              </p>
            </div>

            {/* Profile Card */}
            <div className="md:col-span-6">
              <div className="reveal rounded-3xl border border-[#e5ded1] bg-[#fffdfa] p-8 shadow-sm">
                <div className="flex items-center gap-3 border-b border-[#eee8dc] pb-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#254a87] text-white font-mono font-bold text-base shadow-sm">
                    JM
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#1c1917]">Julius Marselinus</h3>
                    <p className="text-xs text-stone-500 font-medium">Software Development & Data Explorer</p>
                  </div>
                </div>

                <div className="mt-5 space-y-3.5 text-xs text-stone-600">
                  <div className="flex justify-between py-1 border-b border-[#f2ede3]">
                    <span className="text-stone-400">Fokus Utama</span>
                    <span className="font-semibold text-[#1c1917]">Software Engineering & Systems</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#f2ede3]">
                    <span className="text-stone-400">Eksplorasi Data</span>
                    <span className="font-semibold text-[#0284c7]">Data Visualization & Data Modeling</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#f2ede3]">
                    <span className="text-stone-400">Kecerdasan Buatan</span>
                    <span className="font-semibold text-[#f4512a]">Machine Learning & Deep Learning</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#f2ede3]">
                    <span className="text-stone-400">Core Tools</span>
                    <span className="font-semibold text-[#254a87]">Next.js, TypeScript, PostgreSQL, Laravel, MySQL</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-stone-400">Status</span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#254a87] bg-[#eaf0fa] px-2.5 py-0.5 rounded-full border border-[#254a87]/20">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#254a87]" />
                      Active Tech Builder & Explorer
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          FOOTER
         ========================================================================= */}
      <footer className="px-6 py-12 md:px-12 lg:px-20 bg-[#ede9de] border-t border-[#e2dcd0]">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-stone-600">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#eaf0fa] text-xs font-mono font-bold text-[#254a87]">
              JM
            </div>
            <div>
              <p className="font-bold text-[#1c1917]">Julius Marselinus · Portfolio</p>
              <p className="text-[11px] text-stone-400">Software Engineering, Data Visualization & Machine Learning</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <a href={STUDENT_INFO.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#254a87] transition-colors font-medium">
              GitHub
            </a>
            <a href={STUDENT_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#254a87] transition-colors font-medium">
              LinkedIn
            </a>
            <a href={`mailto:${STUDENT_INFO.email}`} className="hover:text-[#254a87] transition-colors font-medium">
              Email
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}
