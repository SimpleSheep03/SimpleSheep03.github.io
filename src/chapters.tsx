import type { ReactNode } from "react";
import { achievements, education, experience, profile, projects, skills } from "./data";

export type Chapter = {
  id: string;
  label: string;
  headline: ReactNode;
  lead: ReactNode;
  body: ReactNode;
};

const Fact = ({ value, text }: { value: string; text: string }) => (
  <div>
    <p className="serif text-3xl font-medium tabular-nums sm:text-4xl">{value}</p>
    <p className="muted mt-1 text-[15px] leading-snug">{text}</p>
  </div>
);

const Ext = ({ href, children, dim }: { href: string; children: ReactNode; dim?: boolean }) => (
  <a href={href} target="_blank" rel="noreferrer" className={`ul ${dim ? "muted" : ""}`}>
    {children}
  </a>
);

const meesho = experience[0];
const intern = experience[1];
const featured = projects.filter((p) => p.kind === "featured");

export const chapters: Chapter[] = [
  {
    id: "hello",
    label: "Hello",
    headline: <>Backend engineer who likes the failure paths.</>,
    lead: (
      <>
        {profile.name}, {profile.location}. {profile.tagline}
      </>
    ),
    body: (
      <div className="grid gap-6 sm:grid-cols-3 sm:gap-8">
        <Fact value="11" text="microservices integrated end to end" />
        <Fact value="7,000+" text="shipments in the first month of go-live" />
        <Fact value="0" text="duplicate shipments across 1,196 timeouts" />
      </div>
    ),
  },
  {
    id: "meesho",
    label: "Meesho",
    headline: <>One courier, eleven services, zero duplicates.</>,
    lead: (
      <>
        {meesho.role} at Meesho, {meesho.period}. Before that, an intern on the same platform ({intern.period}) and at UnifyApps in 2025.
      </>
    ),
    body: (
      <div className="grid gap-6 sm:grid-cols-3 sm:gap-8">
        <div>
          <p className="serif text-xl font-medium">Shiprocket integration</p>
          <p className="muted mt-1 text-[15px] leading-snug">Creation, cancellation, tracking and labels across 11 microservices in Java and Go, from design docs to on-call.</p>
        </div>
        <div>
          <p className="serif text-xl font-medium">Auto-cancellation flow</p>
          <p className="muted mt-1 text-[15px] leading-snug">A delayed, idempotent cancel instead of a retry. 1,196 timed-out partner calls in 24 hours, zero duplicates.</p>
        </div>
        <div>
          <p className="serif text-xl font-medium">Go services</p>
          <p className="muted mt-1 text-[15px] leading-snug">Token rotation shared across 30 pods through a lock-free Redis-backed cache, and a waybill pre-fetch cron behind a feature flag.</p>
        </div>
        <p className="muted text-sm sm:col-span-3">
          As an intern: a new truck-trip type across 2,000+ routes, 141 lost shipment records recovered, a P0 security fix. Stack: {meesho.tags.join(", ")}.
        </p>
      </div>
    ),
  },
  {
    id: "projects",
    label: "Projects",
    headline: <>Two side projects with real users.</>,
    lead: <>Both built on Next.js and MongoDB for the competitive-programming community, and both still running.</>,
    body: (
      <div className="grid gap-8 sm:grid-cols-2 sm:gap-10">
        {featured.map((p) => (
          <div key={p.name}>
            {p.image ? (
              <a href={p.live} target="_blank" rel="noreferrer" className="group block">
                <div className="frame overflow-hidden rounded-md">
                  <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" className="aspect-[16/9] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]" />
                </div>
              </a>
            ) : null}
            <p className="serif mt-4 text-2xl font-medium">{p.name}</p>
            <p className="muted mt-1 text-[15px] leading-snug">{p.subtitle}. {p.metric ? p.metric + "." : p.bullets[0]}</p>
            <p className="mt-3 flex gap-5 text-[15px]">
              {p.live ? <Ext href={p.live}>Visit site →</Ext> : null}
              {p.code ? (
                <Ext href={p.code} dim>
                  Source →
                </Ext>
              ) : null}
            </p>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "cp",
    label: "Competitive programming",
    headline: (
      <>
        Expert. 5&nbsp;Star. Guardian.
      </>
    ),
    lead: <>Maximum ratings on three platforms, plus a year teaching data structures to 50+ students as a teaching assistant at IIIT Allahabad.</>,
    body: (
      <div className="flex flex-wrap gap-x-12 gap-y-6">
        {achievements.map((a) => (
          <a key={a.platform} href={a.link} target="_blank" rel="noreferrer" className="group">
            <p className="label">{a.platform}</p>
            <p className="serif mt-1 text-4xl font-medium tabular-nums sm:text-5xl">{a.rating}</p>
            <p className="muted mt-1 text-[15px]">
              {a.title} · <span className="ul">profile →</span>
            </p>
          </a>
        ))}
      </div>
    ),
  },
  {
    id: "contact",
    label: "Contact",
    headline: <>Let's talk.</>,
    lead: (
      <>
        Open to SDE-1 and backend roles. B.Tech IT, {education[0].school.replace("Indian Institute of Information Technology, ", "IIIT ")}, {education[0].period}.
      </>
    ),
    body: (
      <div>
        <a href={`mailto:${profile.email}`} className="ul serif inline-block break-all text-2xl font-medium sm:text-4xl">
          {profile.email}
        </a>
        <p className="mt-6 flex flex-wrap gap-x-7 gap-y-2 text-[15px]">
          <Ext href={profile.links.linkedin}>LinkedIn</Ext>
          <Ext href={profile.links.github}>GitHub</Ext>
          <Ext href={profile.resume}>Resume (PDF)</Ext>
        </p>
        <p className="muted mt-8 max-w-2xl text-sm leading-relaxed">
          {skills
            .slice(0, 4)
            .map((g) => g.items.join(", "))
            .join(" · ")}
        </p>
      </div>
    ),
  },
];
