import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Heart,
  Mail,
  MapPin,
  Sparkles,
  Users,
  BadgeDollarSign,
  Presentation,
  Shield,
  Brain,
  BookOpen,
  Globe,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

/**
 * One-page interview website template
 * - Replace the PROFILE constants below with your details
 * - Works great as a single, shareable URL (Netlify/Vercel) or a PDF print
 */

const PROFILE = {
  name: "Stacey Sunderland",
  title: "Executive Director Candidate | The Alliance for Early Childhood Development",
  location: "Kenilworth, IL (North Shore)",
  email: "staceysunderland@gmail.com",
  phone: "(479) 283-8651",
  calendarLink: "", // optional
  linkedin: "", // add your LinkedIn URL if you’d like
  tagline:
    "I build thriving early childhood communities by aligning families, educators, and partners around curiosity, safety, and human connection—then backing it with strong revenue strategy and operational clarity.",
  headshotUrl:
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=60", // replace with your headshot
};

const HIGHLIGHTS = [
  {
    icon: Users,
    label: "Community Builder",
    text: "North Shore leader with deep relationships across families, schools, Park Districts, and community partners.",
  },
  {
    icon: BadgeDollarSign,
    label: "Fundraising & Revenue",
    text: "Led/served on fundraising & finance efforts including a $1.5M park campaign; focused on diversified revenue streams.",
  },
  {
    icon: Presentation,
    label: "Board & Operations",
    text: "Former Alliance Board President; experienced in executive hiring, onboarding, and board rhythm/meeting leadership.",
  },
  {
    icon: Sparkles,
    label: "Business Development",
    text: "10+ years corporate business development and sales leadership—brings a commercial ‘hunter’ mindset to sponsorships and donor growth.",
  },
];

const PHILOSOPHY = {
  headline: "My philosophy of early childhood education",
  statement:
    "I believe early childhood education is a shared community—teachers, children, families, and every part of the community that interacts with children. Children thrive not on a single method of learning, but in an environment that supports curiosity, safety, and human connection. In my experience, a thriving early childhood community happens when all stakeholders have access to ongoing learning about the ever-changing landscape of raising children and are given the space to create support, understanding, and inclusivity—so every child can develop to their full potential.",
  pillars: [
    {
      icon: Sparkles,
      title: "Curiosity",
      text: "Learning environments that invite exploration, play, and discovery.",
    },
    {
      icon: Shield,
      title: "Safety",
      text: "Emotionally and physically safe spaces that help children take healthy risks.",
    },
    {
      icon: Users,
      title: "Human connection",
      text: "Relationships—teacher-child and family-school—drive lasting growth.",
    },
    {
      icon: Globe,
      title: "Community alignment",
      text: "When stakeholders share language and tools, children benefit.",
    },
  ],
};

const EXPERIENCE = [
  {
    role: "Park Board Commissioner (Treasurer / Fundraising & Finance)",
    org: "Kenilworth Park District",
    time: "2020 – Present",
    bullets: [
      "Planning & fundraising committee for a $1.5M park project—worked with residents to fund, design, and build the park.",
      "Led the Executive Director hiring process: posting, candidate selection, coordinating three interview rounds, and final offer.",
      "Supported financial oversight for a ~$1M revenue district; monthly board governance and operational efficiency focus.",
      "Championed community engagement initiatives, including successful Food Truck Mondays and joint events with local schools.",
    ],
  },
  {
    role: "President (Board Leadership, Strategic Development, Fundraising)",
    org: "Alliance for Early Childhood Development",
    time: "2020 – 2024",
    bullets: [
      "Partnered with the Executive Director to plan fundraising events, volunteers, and programming.",
      "Helped hire/transition and onboard a new Executive Director; ensured continuity through change.",
      "Created marketing/program guides distributed to ~20 schools; launched social media campaigns and grew visibility by 300%.",
      "Secured added revenue through ads and partnerships with Park Districts and local businesses; supported yearlong play-based events.",
    ],
  },
  {
    role: "Director of Business Development (Team Manager)",
    org: "Verdantix (Sustainability / ESG Research & Advisory)",
    time: "2011 – 2015",
    bullets: [
      "Targeted billion-dollar accounts (e.g., IBM, Microsoft, PwC, Unilever); earned top sales award for 3 consecutive quarters.",
      "Improved team performance from 50% to 103% of new business target within two quarters via activity metrics, training, and focus.",
      "Designed a commission plan aligning BD incentives with CFO objectives; contributed weekly sales strategy in senior leadership meetings.",
      "Led interim marketing and sponsorships; trained new employees on Salesforce and managed a team of 5 BDMs.",
    ],
  },
];

const PROGRAM_IDEAS = [
  {
    title: "The Summit (Annual Conference)",
    icon: Calendar,
    description:
      "A signature convening for educators, families, and community leaders—spotlighting best practices and urgent needs.",
    bullets: [
      "AI for educators: time-saving planning, differentiated supports, documentation, and family communication.",
      "Mental health: trauma-informed approaches, staff wellness, and family resilience.",
      "Curriculum & inclusion: play-based learning, neurodiversity, and culturally responsive practice.",
      "Sponsor tiers for businesses + scholarship fund for educators.",
    ],
  },
  {
    title: "Bump Club (New Revenue Stream)",
    icon: Heart,
    description:
      "A new community pillar that prepares parents for parenthood and creates belonging—while building a pipeline into other programs.",
    bullets: [
      "Birth & newborn classes, lactation support, and parent circles.",
      "Community-building events with brand visibility and member referrals.",
      "Partnerships with hospitals, doulas, therapists, and pediatric practices.",
      "Membership model + sponsored series for equitable access.",
    ],
  },
  {
    title: "New Junior Board",
    icon: Users,
    description:
      "A next-generation leadership and fundraising engine to expand the donor base and volunteer capacity.",
    bullets: [
      "Clear purpose: friend-raising, event support, and targeted giving goals.",
      "Ambassador program for social media, employer matching, and peer-to-peer fundraising.",
      "Mentorship pathway into board committees.",
      "Annual signature social event tied to mission storytelling.",
    ],
  },
];

const DONOR_STRATEGY = [
  {
    title: "Family donors",
    bullets: [
      "Offer clear impact stories: how support improves children’s daily experiences and family wellbeing.",
      "Create giving circles tied to programs (scholarships, educator training, mental health supports).",
      "Host intimate gatherings: “coffee & conversation” with educators and parent ambassadors.",
    ],
  },
  {
    title: "Business donors",
    bullets: [
      "Position giving as workforce development: reliable childcare and early learning strengthens local talent.",
      "Offer visible sponsorship: Summit, family events, and community resource guides.",
      "Develop year-round partnership packages (volunteer days, matching gifts, event underwriting).",
    ],
  },
  {
    title: "Community donors",
    bullets: [
      "Invite broad participation with approachable entry points: monthly giving, event tickets, and in-kind support.",
      "Use campaigns that unite the community (back-to-school, holiday drive, educator appreciation).",
      "Build trust through transparency: outcomes, testimonials, and annual impact reports.",
    ],
  },
];

const BRANDING_POINTS = [
  "Strengthen red/white visual identity across all platforms with consistent templates and story cadence.",
  "Amplify educator and family voices (short videos, quotes, and behind-the-scenes program moments).",
  "Leverage signature moments: The Summit, Bump Club launches, and community partnerships.",
  "Build a simple content engine: weekly highlight + monthly impact story + quarterly donor update.",
];

const FIRST_90_DAYS = [
  {
    title: "Listen & learn",
    bullets: [
      "Meet staff, board, families, and key partners to understand strengths and pain points.",
      "Review programs, finances, donor pipeline, and current brand presence.",
      "Align on a shared definition of success and a few measurable priorities.",
    ],
  },
  {
    title: "Clarify strategy",
    bullets: [
      "Create a one-page strategy map: mission → programs → outcomes → fundraising.",
      "Define donor journeys and sponsorship offerings (family, business, community).",
      "Draft annual calendar: Summit, campaigns, board moments, and community events.",
    ],
  },
  {
    title: "Build momentum",
    bullets: [
      "Launch quick-win communications: refreshed website copy + impact highlights.",
      "Stand up Junior Board recruitment plan and first event concept.",
      "Pilot Bump Club interest list + partner outreach; confirm Summit theme track.",
    ],
  },
];

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function Section({ id, title, eyebrow, children }) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="mb-6">
        {eyebrow ? (
          <div className="text-xs tracking-widest uppercase text-red-700/80">
            {eyebrow}
          </div>
        ) : null}
        <h2 className="text-2xl md:text-3xl font-semibold text-slate-900">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

function NavPill({ href, label }) {
  return (
    <a
      href={href}
      className="px-3 py-1.5 rounded-full text-sm text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition"
    >
      {label}
    </a>
  );
}

export default function InterviewWebsite() {
  const [copied, setCopied] = useState(false);

  const year = useMemo(() => new Date().getFullYear(), []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Top banner */}
      <div className="w-full bg-red-700 text-white">
        <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between gap-3">
          <div className="text-sm opacity-95">
            Interview one-pager • {PROFILE.title}
          </div>
          <div className="hidden md:flex items-center gap-2 text-sm opacity-95">
            <MapPin className="h-4 w-4" />
            <span>{PROFILE.location}</span>
          </div>
        </div>
      </div>

      {/* Sticky nav */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <a href="#top" className="font-semibold tracking-tight">
            {PROFILE.name}
          </a>
          <div className="hidden md:flex items-center gap-1">
            <NavPill href="#about" label="About" />
            <NavPill href="#philosophy" label="Philosophy" />
            <NavPill href="#experience" label="Experience" />
            <NavPill href="#strategy" label="Strategy" />
            <NavPill href="#90days" label="90-Day Plan" />
            <NavPill href="#contact" label="Contact" />
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="border-red-200 text-red-700 hover:bg-red-50"
              onClick={handleCopyEmail}
            >
              <Mail className="h-4 w-4 mr-2" />
              {copied ? "Copied" : "Email"}
            </Button>
            {PROFILE.calendarLink ? (
              <Button
                asChild
                className="bg-red-700 hover:bg-red-800 text-white"
              >
                <a href={PROFILE.calendarLink} target="_blank" rel="noreferrer">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule
                </a>
              </Button>
            ) : (
              <Button
                asChild
                className="bg-red-700 hover:bg-red-800 text-white"
              >
                <a href="#contact">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Let’s connect
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Hero */}
      <div id="top" className="max-w-6xl mx-auto px-4 py-10 md:py-14">
        <div className="grid md:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="md:col-span-7"
          >
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge className="bg-red-700 hover:bg-red-700 text-white">
                Executive Director
              </Badge>
              <Badge variant="secondary" className="bg-slate-100">
                Early Childhood
              </Badge>
              <Badge variant="secondary" className="bg-slate-100">
                Fundraising
              </Badge>
              <Badge variant="secondary" className="bg-slate-100">
                Community Partnerships
              </Badge>
            </div>
            <h1 className="text-3xl md:text-5xl font-semibold tracking-tight leading-tight">
              {PROFILE.tagline}
            </h1>
            <p className="mt-4 text-slate-600 text-lg">
              This page is designed to support our conversation—who I am, how I
              lead, and the outcomes I’d aim to deliver.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                asChild
                className="bg-red-700 hover:bg-red-800 text-white"
              >
                <a href="#strategy">
                  My plan & priorities <ArrowRight className="h-4 w-4 ml-2" />
                </a>
              </Button>
              {PROFILE.linkedin ? (
                <Button
                  asChild
                  variant="outline"
                  className="border-slate-300"
                >
                  <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                    View LinkedIn
                  </a>
                </Button>
              ) : null}
            </div>

            <div className="mt-8 grid sm:grid-cols-2 gap-3">
              {HIGHLIGHTS.map((h) => (
                <Card key={h.label} className="rounded-2xl border-slate-200">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="h-10 w-10 rounded-2xl bg-red-50 flex items-center justify-center">
                        <h.icon className="h-5 w-5 text-red-700" />
                      </div>
                      <div>
                        <div className="font-semibold">{h.label}</div>
                        <div className="text-sm text-slate-600 mt-1">
                          {h.text}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="md:col-span-5"
          >
            <Card className="rounded-2xl border-slate-200 overflow-hidden">
              <div className="relative">
                <img
                  src={PROFILE.headshotUrl}
                  alt="Headshot"
                  className="w-full h-64 md:h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/40 to-transparent" />
              </div>
              <CardContent className="p-5">
                <div className="text-xl font-semibold tracking-tight">
                  {PROFILE.name}
                </div>
                <div className="text-slate-600 mt-1">{PROFILE.title}</div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Badge variant="outline" className="border-red-200 text-red-700">
                    Values-led
                  </Badge>
                  <Badge variant="outline" className="border-red-200 text-red-700">
                    Outcomes-driven
                  </Badge>
                  <Badge variant="outline" className="border-red-200 text-red-700">
                    Inclusive
                  </Badge>
                </div>
                <Separator className="my-5" />
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-slate-700">
                    <MapPin className="h-4 w-4 text-red-700" />
                    <span>{PROFILE.location}</span>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="flex items-center gap-2 text-slate-700 hover:text-slate-900"
                    type="button"
                  >
                    <Mail className="h-4 w-4 text-red-700" />
                    <span className="underline underline-offset-4">
                      {PROFILE.email}
                    </span>
                    <span className="text-xs text-slate-500">
                      {copied ? "(copied)" : "(click to copy)"}
                    </span>
                  </button>
                  {PROFILE.phone ? (
                    <div className="flex items-center gap-2 text-slate-700">
                      <span className="text-red-700">☎</span>
                      <span>{PROFILE.phone}</span>
                    </div>
                  ) : null}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 pb-16 space-y-14">
        {/* About */}
        <Section id="about" eyebrow="Who I am" title="About">
          <div className="grid md:grid-cols-12 gap-6">
            <Card className="md:col-span-7 rounded-2xl border-slate-200">
              <CardContent className="p-6">
                <p className="text-slate-700 leading-relaxed">
                  I’m an early childhood leader who enjoys building the conditions
                  for people to do their best work: clear goals, strong
                  relationships, and a culture that centers children and
                  families. I balance warmth with accountability and focus on
                  sustainable systems—so impact is repeatable, not heroic.
                </p>
                <Separator className="my-5" />
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex gap-3">
                    <div className="h-10 w-10 rounded-2xl bg-slate-100 flex items-center justify-center">
                      <BookOpen className="h-5 w-5 text-slate-700" />
                    </div>
                    <div>
                      <div className="font-semibold">Leadership style</div>
                      <div className="text-sm text-slate-600 mt-1">
                        Collaborative, data-informed, and deeply human.
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="h-10 w-10 rounded-2xl bg-slate-100 flex items-center justify-center">
                      <Brain className="h-5 w-5 text-slate-700" />
                    </div>
                    <div>
                      <div className="font-semibold">What I optimize for</div>
                      <div className="text-sm text-slate-600 mt-1">
                        Trust + clarity → better outcomes for children.
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="md:col-span-5 rounded-2xl border-slate-200">
              <CardHeader>
                <CardTitle>Evidence of impact (edit these)</CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <ul className="space-y-3">
                  {[
                    "$1.5M capital campaign experience (park project)",
                    "300% growth in brand visibility via marketing + social",
                    "Former Alliance Board President with deep institutional knowledge",
                    "10+ years corporate business development; strong sponsorship + partnership skillset"
                  ].map(
                    (t) => (
                      <li key={t} className="flex gap-2">
                        <CheckCircle2 className="h-5 w-5 text-red-700 mt-0.5" />
                        <span className="text-slate-700">{t}</span>
                      </li>
                    )
                  )}
                </ul>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* Philosophy */}
        <Section id="philosophy" eyebrow="Why I do this" title={PHILOSOPHY.headline}>
          <Card className="rounded-2xl border-slate-200">
            <CardContent className="p-6">
              <p className="text-slate-700 leading-relaxed">
                {PHILOSOPHY.statement}
              </p>
              <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {PHILOSOPHY.pillars.map((p) => (
                  <Card
                    key={p.title}
                    className="rounded-2xl border-slate-200 bg-white"
                  >
                    <CardContent className="p-4">
                      <div className="h-10 w-10 rounded-2xl bg-red-50 flex items-center justify-center">
                        <p.icon className="h-5 w-5 text-red-700" />
                      </div>
                      <div className="mt-3 font-semibold">{p.title}</div>
                      <div className="mt-1 text-sm text-slate-600">
                        {p.text}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </Section>

        {/* Experience */}
        <Section id="experience" eyebrow="What I’ve done" title="Experience">
          <div className="grid md:grid-cols-2 gap-6">
            {EXPERIENCE.map((e) => (
              <Card key={e.role} className="rounded-2xl border-slate-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-lg font-semibold">{e.role}</div>
                      <div className="text-slate-600">{e.org}</div>
                    </div>
                    <Badge variant="secondary" className="bg-slate-100">
                      {e.time}
                    </Badge>
                  </div>
                  <Separator className="my-4" />
                  <ul className="space-y-3">
                    {e.bullets.map((b) => (
                      <li key={b} className="flex gap-2">
                        <CheckCircle2 className="h-5 w-5 text-red-700 mt-0.5" />
                        <span className="text-slate-700">{b}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        {/* Strategy */}
        <Section id="strategy" eyebrow="How I’d lead" title="Strategy for the role">
          <div className="grid lg:grid-cols-12 gap-6">
            <Card className="lg:col-span-7 rounded-2xl border-slate-200">
              <CardHeader>
                <CardTitle>Program priorities</CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <div className="space-y-4">
                  {PROGRAM_IDEAS.map((p) => (
                    <Card
                      key={p.title}
                      className="rounded-2xl border-slate-200"
                    >
                      <CardContent className="p-5">
                        <div className="flex items-start gap-3">
                          <div className="h-10 w-10 rounded-2xl bg-red-50 flex items-center justify-center">
                            <p.icon className="h-5 w-5 text-red-700" />
                          </div>
                          <div className="flex-1">
                            <div className="font-semibold text-lg">
                              {p.title}
                            </div>
                            <div className="text-slate-600 mt-1">
                              {p.description}
                            </div>
                            <ul className="mt-3 space-y-2">
                              {p.bullets.map((b) => (
                                <li key={b} className="flex gap-2">
                                  <CheckCircle2 className="h-5 w-5 text-red-700 mt-0.5" />
                                  <span className="text-slate-700">{b}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="lg:col-span-5 space-y-6">
              <Card className="rounded-2xl border-slate-200">
                <CardHeader>
                  <CardTitle>Fundraising approach</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0">
                  <div className="space-y-4">
                    {DONOR_STRATEGY.map((d) => (
                      <div key={d.title}>
                        <div className="font-semibold capitalize">
                          {d.title}
                        </div>
                        <ul className="mt-2 space-y-2">
                          {d.bullets.map((b) => (
                            <li key={b} className="flex gap-2">
                              <CheckCircle2 className="h-5 w-5 text-red-700 mt-0.5" />
                              <span className="text-slate-700">{b}</span>
                            </li>
                          ))}
                        </ul>
                        <Separator className="my-4" />
                      </div>
                    ))}
                  </div>
                  <div className="rounded-2xl bg-red-50 border border-red-100 p-4">
                    <div className="font-semibold text-red-900">
                      Guiding principle
                    </div>
                    <div className="text-sm text-red-900/80 mt-1">
                      Raise money by telling the truth: clear outcomes, real
                      stories, and transparent stewardship.
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-2xl border-slate-200">
                <CardHeader>
                  <CardTitle>Branding & visibility</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0">
                  <ul className="space-y-3">
                    {BRANDING_POINTS.map((b) => (
                      <li key={b} className="flex gap-2">
                        <CheckCircle2 className="h-5 w-5 text-red-700 mt-0.5" />
                        <span className="text-slate-700">{b}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* 90 Day Plan */}
        <Section id="90days" eyebrow="What I’d do first" title="First 90 days">
          <div className="grid md:grid-cols-3 gap-6">
            {FIRST_90_DAYS.map((p) => (
              <Card key={p.title} className="rounded-2xl border-slate-200">
                <CardHeader>
                  <CardTitle className="capitalize">{p.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0">
                  <ul className="space-y-3">
                    {p.bullets.map((b) => (
                      <li key={b} className="flex gap-2">
                        <CheckCircle2 className="h-5 w-5 text-red-700 mt-0.5" />
                        <span className="text-slate-700">{b}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" eyebrow="Reach me" title="Contact">
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <Card className="lg:col-span-5 rounded-2xl border-slate-200">
              <CardContent className="p-6">
                <div className="text-lg font-semibold">Let’s talk</div>
                <p className="text-slate-600 mt-1">
                  If helpful, I can share additional examples of fundraising
                  plans, board development, or program design.
                </p>
                <Separator className="my-5" />
                <div className="space-y-3">
                  <button
                    onClick={handleCopyEmail}
                    className="w-full text-left rounded-2xl border border-slate-200 hover:bg-slate-50 p-4 transition"
                    type="button"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Mail className="h-5 w-5 text-red-700" />
                        <span className="font-semibold">Email</span>
                      </div>
                      <span className="text-sm text-slate-500">
                        {copied ? "Copied" : "Copy"}
                      </span>
                    </div>
                    <div className="text-slate-700 mt-1">{PROFILE.email}</div>
                  </button>

                  {PROFILE.calendarLink ? (
                    <a
                      href={PROFILE.calendarLink}
                      target="_blank"
                      rel="noreferrer"
                      className="block rounded-2xl border border-red-200 bg-red-50 hover:bg-red-100/60 p-4 transition"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-5 w-5 text-red-700" />
                          <span className="font-semibold">Schedule</span>
                        </div>
                        <ArrowRight className="h-4 w-4 text-red-700" />
                      </div>
                      <div className="text-slate-700 mt-1">
                        Pick a time that works for you
                      </div>
                    </a>
                  ) : null}
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-7 rounded-2xl border-slate-200">
              <CardHeader>
                <CardTitle>Quick message (optional)</CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const form = new FormData(e.currentTarget);
                    const name = String(form.get("name") || "");
                    const msg = String(form.get("message") || "");
                    const subject = encodeURIComponent(
                      `Interview follow-up – ${PROFILE.name}`
                    );
                    const body = encodeURIComponent(
                      `Name: ${name}\n\nMessage:\n${msg}`
                    );
                    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
                  }}
                  className="space-y-4"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Your name</label>
                      <Input
                        name="name"
                        placeholder="Jane Smith"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Topic</label>
                      <Input
                        name="topic"
                        placeholder="Fundraising / Programs / Board"
                        className="mt-1"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Message</label>
                    <Textarea
                      name="message"
                      placeholder="Share a note, request materials, or propose next steps."
                      className="mt-1 min-h-[120px]"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="bg-red-700 hover:bg-red-800 text-white"
                  >
                    Send via email
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* Footer */}
        <div className="pt-6 pb-2">
          <Separator className="mb-6" />
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-sm text-slate-500">
            <div>
              © {year} {PROFILE.name}. Built for interview sharing.
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1">
                <Sparkles className="h-4 w-4" /> Values
              </span>
              <span className="text-slate-300">•</span>
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="h-4 w-4" /> Outcomes
              </span>
              <span className="text-slate-300">•</span>
              <span className="inline-flex items-center gap-1">
                <Users className="h-4 w-4" /> Community
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Print hint */}
      <style>{`
        @media print {
          .sticky { position: static !important; }
          a[href]:after { content: ""; }
        }
      `}</style>
    </div>
  );
}
