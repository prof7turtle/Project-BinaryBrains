import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion } from "motion/react";
import Layout from "@/components/layout/Layout";
import LightRays from "@/components/LightRays";
import { Calendar, MapPin, Users, Trophy } from "lucide-react";

interface PastEvent {
  title: string;
  date: string;
  description: string;
  attendees: number;
  type: string;
}

interface UpcomingEvent {
  title: string;
  date: string;
  location: string;
  description: string;
  featured?: boolean;
}

const pastEvents: PastEvent[] = [
  {
    title: "AlgoHeist 2026",
    date: "22nd March 2026",
    description:
      "Our flagship DSA coding competition with exciting prizes and opportunities.",
    attendees: 300,
    type: "Contest",
  },
  {
    title: "DSA Bootcamp 2025",
    date: "November 2025",
    description:
      "A 2-week intensive bootcamp covering arrays, trees, graphs, and dynamic programming.",
    attendees: 150,
    type: "Workshop",
  },
  {
    title: "Web Dev Weekend",
    date: "October 2025",
    description:
      "48-hour hackathon building full-stack applications with React and Node.js.",
    attendees: 80,
    type: "Hackathon",
  },
  {
    title: "AI/ML Workshop Series",
    date: "September 2025",
    description:
      "Introduction to machine learning, neural networks, and practical applications.",
    attendees: 120,
    type: "Workshop",
  },
  {
    title: "Open Source Contribution Drive",
    date: "August 2025",
    description:
      "Month-long initiative to contribute to popular open source projects.",
    attendees: 60,
    type: "Initiative",
  },
  {
    title: "CodeSprint 2025",
    date: "July 2025",
    description: "Competitive programming contest with prizes worth ₹50,000.",
    attendees: 200,
    type: "Contest",
  },
  {
    title: "Tech Talk: Industry Insights",
    date: "June 2025",
    description:
      "Guest speakers from Google, Microsoft, and startups shared their experiences.",
    attendees: 180,
    type: "Talk",
  },
];

const upcomingEvents: UpcomingEvent[] = [];

const Events = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const shouldReduceMotion = useReducedMotion();
  const lineScale = useMotionValue(0);
  const [activeDots, setActiveDots] = useState<boolean[]>(() =>
    pastEvents.map(() => false)
  );

  useEffect(() => {
    let rafId = 0;

    const updateTimeline = () => {
      const container = timelineRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const scrollHeight = document.documentElement.scrollHeight;
      const maxScroll = Math.max(0, scrollHeight - viewportHeight);

      const timelineTop = rect.top + scrollY;
      const timelineHeight = rect.height;

      const anchorY = viewportHeight * 0.6;
      const startScroll = timelineTop - anchorY;
      const naturalEndScroll = timelineTop + timelineHeight - anchorY;
      const effectiveEndScroll = Math.min(naturalEndScroll, maxScroll);

      let progress: number;
      if (maxScroll <= 1) {
        progress = 1;
      } else if (scrollY >= maxScroll - 1) {
        progress = 1;
      } else if (effectiveEndScroll <= startScroll) {
        progress = scrollY >= effectiveEndScroll ? 1 : 0;
      } else {
        const raw = (scrollY - startScroll) / (effectiveEndScroll - startScroll);
        progress = Math.min(1, Math.max(0, raw));
      }

      lineScale.set(progress);

      const tipPx = progress * timelineHeight;
      const nextActive = pastEvents.map((_, index) => {
        if (progress >= 1) return true;
        const dot = dotRefs.current[index];
        if (!dot) return false;
        const dotRect = dot.getBoundingClientRect();
        const dotCenterPx = dotRect.top - rect.top + dotRect.height / 2;
        return tipPx >= dotCenterPx;
      });

      setActiveDots((prev) => {
        if (
          prev.length === nextActive.length &&
          prev.every((value, index) => value === nextActive[index])
        ) {
          return prev;
        }
        return nextActive;
      });
    };

    const scheduleUpdate = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateTimeline);
    };

    updateTimeline();

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleUpdate)
        : null;
    if (resizeObserver && timelineRef.current) {
      resizeObserver.observe(timelineRef.current);
      resizeObserver.observe(document.documentElement);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      resizeObserver?.disconnect();
    };
  }, [lineScale]);
  return (
    <Layout>
      <div className="relative min-h-screen overflow-hidden bg-black text-white">
        {/* Global LightRays background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <LightRays
            raysOrigin="top-center"
            raysColor="#F87014"
            raysSpeed={1}
            lightSpread={1.2}
            rayLength={8}
            followMouse={true}
            mouseInfluence={0.15}
            noiseAmount={0}
            distortion={0}
            pulsating={false}
            fadeDistance={2}
            saturation={1}
          />
        </div>

        {/* Global overlays */}
        <div className="absolute inset-0 z-[1] bg-black/60" />
        <div className="absolute inset-0 z-[2] bg-[radial-gradient(circle_at_top,rgba(248,112,20,0.16),transparent_28%)]" />
        <div className="absolute inset-0 z-[2] bg-gradient-to-b from-black/20 via-black/45 to-black" />

        {/* Content */}
        <div className="relative z-10">
          {/* Hero */}
          <section className="px-6 py-24 md:py-32">
            <div className="max-w-5xl mx-auto text-center">
              <span className="inline-flex items-center px-4 py-2 rounded-full border border-[#F87014]/25 bg-[#F87014]/10 text-[#F87014] text-sm font-medium mb-5 shadow-[0_0_20px_rgba(248,112,20,0.10)]">
                Events & Achievements
              </span>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6 tracking-tight">
                Learn, Build,{" "}
                <span className="text-[#F87014] drop-shadow-[0_0_16px_rgba(248,112,20,0.28)]">
                  Compete
                </span>
              </h1>

              <p className="text-lg text-white/65 max-w-2xl mx-auto leading-relaxed">
                From workshops to hackathons, we organize experiences that push members
                to grow, build, and perform under real challenges.
              </p>
            </div>
          </section>

          {/* Upcoming Events */}
          {upcomingEvents.length > 0 && (
            <section className="px-6 pb-20">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-8">
                  Upcoming Events
                </h2>

                <div className="space-y-6">
                  {upcomingEvents.map((event) => (
                    <div
                      key={event.title}
                      className={`relative overflow-hidden rounded-3xl border p-6 md:p-8 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.28)] ${
                        event.featured
                          ? "border-[#F87014]/30 bg-[#F87014]/[0.06]"
                          : "border-white/10 bg-white/[0.04]"
                      }`}
                    >
                      {event.featured && (
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#F87014]/20 bg-[#F87014]/10 text-[#F87014] text-xs font-medium mb-4">
                          <Trophy className="h-3 w-3" />
                          Featured Event
                        </div>
                      )}

                      <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-2">
                        {event.title}
                      </h3>

                      <p className="text-white/65 mb-5 max-w-3xl">{event.description}</p>

                      <div className="flex flex-wrap gap-3 text-sm">
                        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-white/85">
                          <Calendar className="h-4 w-4 text-[#F87014]" />
                          {event.date}
                        </div>

                        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-white/85">
                          <MapPin className="h-4 w-4 text-[#F87014]" />
                          {event.location}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Past Events */}
          <section className="px-6 pb-24">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-8">
                Past Events
              </h2>

              <div ref={timelineRef} className="relative mx-auto w-full">
                {/* Centre line track + animated orange fill */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 bottom-0 left-1/2 z-0 w-[2px] -translate-x-1/2 rounded-full bg-white/15"
                >
                  <motion.div
                    className="h-full w-full origin-top rounded-full bg-[#F87014] shadow-[0_0_12px_rgba(248,112,20,0.45)]"
                    style={{ scaleY: lineScale }}
                  />
                </div>

                <ol className="flex flex-col md:gap-10">
                  {pastEvents.map((event, index) => {
                    const isLeft = index % 2 === 0;
                    const isActive = activeDots[index] ?? false;

                    return (
                      <li
                        key={event.title}
                        className={`relative md:grid md:grid-cols-2 md:gap-x-12 md:pt-0 ${
                          index === 0 ? "pt-12" : "pt-16"
                        }`}
                      >
                        {/* Timeline dot */}
                        <span
                          ref={(el) => {
                            dotRefs.current[index] = el;
                          }}
                          aria-hidden="true"
                          className={`pointer-events-none absolute left-1/2 z-20 h-4 w-4 -translate-x-1/2 rounded-full border-2 md:top-7 ${
                            index === 0 ? "top-4" : "top-6"
                          } ${
                            shouldReduceMotion
                              ? ""
                              : "transition-[background-color,border-color,box-shadow] duration-300"
                          } ${
                            isActive
                              ? "border-[#F87014] bg-[#F87014] shadow-[0_0_0_5px_rgba(248,112,20,0.2),0_0_18px_rgba(248,112,20,0.75)]"
                              : "border-white/25 bg-[#0e0b09]"
                          }`}
                        />

                        {/* Card */}
                        <motion.article
                          initial={false}
                          animate={{ y: shouldReduceMotion || isActive ? 0 : 12 }}
                          transition={
                            shouldReduceMotion
                              ? { duration: 0 }
                              : { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
                          }
                          className={`relative z-10 mx-auto w-full max-w-[440px] rounded-3xl border bg-[#0e0b09] p-6 text-left md:mx-0 md:max-w-none ${
                            isLeft ? "md:col-start-1" : "md:col-start-2"
                          } ${
                            shouldReduceMotion
                              ? ""
                              : "transition-[border-color,box-shadow] duration-300"
                          } ${
                            isActive
                              ? "border-[#F87014]/60 shadow-[0_10px_30px_rgba(248,112,20,0.12)]"
                              : "border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.22)]"
                          }`}
                        >
                          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                            <span className="rounded-full border border-[#F87014]/20 bg-[#F87014]/10 px-3 py-1 text-xs font-medium text-[#F87014]">
                              {event.type}
                            </span>
                            <span className="text-sm text-white/45">{event.date}</span>
                          </div>

                          <h3 className="mb-2 font-display text-lg font-semibold text-white">
                            {event.title}
                          </h3>

                          <p className="mb-5 text-sm leading-relaxed text-white/60">
                            {event.description}
                          </p>

                          <div className="flex items-center gap-2 text-sm text-white/55">
                            <Users className="h-4 w-4 text-[#F87014]" />
                            {event.attendees} attendees
                          </div>
                        </motion.article>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default Events;
