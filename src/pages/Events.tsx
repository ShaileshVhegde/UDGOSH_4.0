import EventVisual from "@/components/fest/EventVisual";
import { FestButton } from "@/components/fest/FestButton";
import PageShell from "@/components/fest/PageShell";
import SectionHeading from "@/components/fest/SectionHeading";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  eventCategories,
  events,
  generalRules,
  globalCoordinators,
  type FestivalEvent,
} from "@/data/events";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ExternalLink, Info, MessageCircle, Phone } from "lucide-react";
import { useMemo, useState } from "react";

const categoryTone: Record<string, string> = {
  Music: "bg-gradient-to-br from-[#FFF3BE] via-[#FFEAA0] to-[#F5C518]/30",
  Dance: "bg-gradient-to-br from-[#FFE8F3] via-[#FFD6E8] to-[#F23A8A]/20",
  Fashion: "bg-gradient-to-br from-[#FFF0F4] via-[#FFE3D6] to-[#FF8A65]/30",
  Art: "bg-gradient-to-br from-[#FFF6DC] via-[#FFEAA3] to-[#F5C518]/30",
  Traditional: "bg-gradient-to-br from-[#FFF4E4] via-[#FFE2D1] to-[#F23A8A]/20",
  Culinary: "bg-gradient-to-br from-[#FFF6E0] via-[#FFE6B0] to-[#F5C518]/35",
  Digital: "bg-gradient-to-br from-[#FFF0F5] via-[#FFE6E8] to-[#FF8A65]/25",
  Gaming: "bg-gradient-to-br from-[#FFF0E8] via-[#FFDFD6] to-[#F23A8A]/20",
  "General Knowledge": "bg-gradient-to-br from-[#FFF6DC] via-[#FFE8A3] to-[#F5C518]/35",
  Sports: "bg-gradient-to-br from-[#FFF3C4] via-[#FFE5B4] to-[#FF8A65]/30",
};

export default function Events() {
  const [activeDay, setActiveDay] = useState<"All" | "sports" | "cultural">("All");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    let list = events;
    if (activeDay !== "All") {
      list = list.filter((event) => event.dayType === activeDay);
    }
    if (activeCategory !== "All") {
      list = list.filter((event) => event.category === activeCategory);
    }
    return list;
  }, [activeCategory, activeDay]);

  return (
    <PageShell>
      <div className="fest-container pb-16 pt-8 sm:pt-12">
        <SectionHeading
          eyebrow="Competitions"
          title="Festival Events"
          subtitle="15 December 2026 (Sports Day) & 16 December 2026 (Cultural Day)"
        />

        {/* Coordinators */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 overflow-hidden rounded-[1.75rem] border border-ink/10 bg-white p-5 sm:p-7"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose">
                Need help registering?
              </p>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-ink">
                Event Coordinators Details
              </h2>
            </div>
            <div className="grid flex-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-cream p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Coordinator
                </p>
                <p className="mt-2 font-semibold text-ink">
                  {globalCoordinators.coordinator.name}
                </p>
              </div>
              <div className="rounded-2xl bg-cream p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Event Coordinators
                </p>
                <ul className="mt-2 space-y-2">
                  {globalCoordinators.eventCoordinators.map((c) => (
                    <li key={c.name}>
                      <p className="font-semibold text-ink">{c.name}</p>
                      <a
                        href={`tel:${c.phone.replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-1.5 text-sm text-rose"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        {c.phone}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-blush/50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Student Event Secretaries
                </p>
                <ul className="mt-2 space-y-2">
                  {globalCoordinators.studentCoordinators.map((c) => (
                    <li key={c.name}>
                      <p className="font-semibold text-ink">{c.name}</p>
                      <a
                        href={`tel:${c.phone.replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-1.5 text-sm text-rose"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        {c.phone}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Filters */}
        <div className="sticky top-14 z-40 -mx-4 mb-6 space-y-2.5 bg-ivory/90 px-4 py-3 backdrop-blur-md sm:top-16 sm:mx-0 sm:rounded-2xl sm:border sm:border-ink/10 sm:bg-white/90 sm:px-4">
          {/* Day distinction tabs */}
          <div className="flex flex-wrap items-center gap-2 border-b border-ink/5 pb-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground mr-1">
              Filter by Day:
            </span>
            <button
              type="button"
              onClick={() => setActiveDay("All")}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-semibold transition",
                activeDay === "All"
                  ? "bg-ink text-white"
                  : "bg-cream text-muted-foreground hover:text-ink",
              )}
            >
              All Events (10)
            </button>
            <button
              type="button"
              onClick={() => setActiveDay("sports")}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-semibold transition",
                activeDay === "sports"
                  ? "bg-amber-500 text-ink shadow-xs"
                  : "bg-amber-100/70 text-amber-950 hover:bg-amber-200",
              )}
            >
              Day 1: Sports Day (15 Dec)
            </button>
            <button
              type="button"
              onClick={() => setActiveDay("cultural")}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-semibold transition",
                activeDay === "cultural"
                  ? "bg-rose text-white shadow-xs"
                  : "bg-pink-100/70 text-rose hover:bg-pink-200",
              )}
            >
              Day 2: Cultural Day (16 Dec)
            </button>
          </div>

          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {eventCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition",
                  activeCategory === category
                    ? "bg-plum text-white"
                    : "bg-white text-muted-foreground ring-1 ring-ink/10 hover:text-ink",
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Numbered editorial event list */}
        <div className="space-y-5">
          {filtered.map((event, index) => (
            <EventRow key={event.name} event={event} index={index} />
          ))}
        </div>

        {/* General rules */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 rounded-[1.75rem] border border-ink/10 bg-plum p-6 text-white sm:p-8"
        >
          <h2 className="font-display text-2xl font-extrabold text-sunshine sm:text-3xl">
            General Rules and Regulations
          </h2>
          <ol className="mt-6 space-y-3">
            {generalRules.map((rule, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed text-white/80 sm:text-base">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sunshine/20 font-display text-xs font-bold text-sunshine">
                  {i + 1}
                </span>
                <span>{rule}</span>
              </li>
            ))}
          </ol>
        </motion.section>
      </div>
    </PageShell>
  );
}

function EventRow({ event, index: _index }: { event: FestivalEvent; index: number }) {

  const secondaryBtnStyle =
    "inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[#DEC19D] bg-gradient-to-b from-[#FFFDF8] to-[#FFF5E6] px-4 py-2.5 text-sm font-bold text-ink shadow-[0_3px_0_0_#DEC19D] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CCA87E] hover:bg-[#FFF0DA] hover:shadow-[0_5px_0_0_#CCA87E] active:translate-y-0.5 active:shadow-[0_1px_0_0_#CCA87E] select-none";

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.35 }}
      className={cn(
        "group overflow-hidden rounded-[1.75rem] border border-[#D9BEA7] bg-gradient-to-br from-[#FFFDF9] via-[#FFF6EB] to-[#FFEDE0] shadow-[0_8px_24px_-4px_rgba(61,36,56,0.08),0_2px_8px_rgba(61,36,56,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-rose/40 hover:shadow-[0_16px_36px_-6px_rgba(61,36,56,0.14),0_6px_16px_rgba(61,36,56,0.06)]",
      )}
    >
      <div className="grid gap-0 lg:grid-cols-[180px_1fr]">
        {/* Event Visual & Badge Column */}
        <div
          className={cn(
            "flex items-center justify-between gap-4 border-b border-[#D9BEA7]/80 p-4 sm:p-5 lg:flex-col lg:justify-center lg:border-b-0 lg:border-r lg:p-0",
            categoryTone[event.category] ?? "bg-butter/40",
          )}
        >
          <div className="flex items-center gap-3.5 lg:flex-col lg:gap-0">
            <EventVisual
              name={event.name}
              category={event.category}
              className="h-24 w-24 sm:h-28 sm:w-28 lg:h-36 lg:w-36 object-contain transition-transform duration-200 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col items-end gap-1.5 lg:hidden">
            <span className="inline-block rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-plum shadow-xs border border-ink/5">
              {event.category}
            </span>
            <span
              className={cn(
                "inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider border",
                event.dayType === "sports"
                  ? "bg-amber-100 text-amber-950 border-amber-300"
                  : "bg-pink-100 text-rose-950 border-pink-300",
              )}
            >
              {event.dayType === "sports" ? "15 Dec · Sports" : "16 Dec · Cultural"}
            </span>
          </div>
        </div>

        {/* Content & Action Buttons */}
        <div className="flex flex-col gap-5 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 flex-1">
            <div className="hidden lg:flex items-center gap-2 mb-2.5">
              <span className="rounded-full bg-ink/5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-plum border border-ink/5">
                {event.category}
              </span>
              <span
                className={cn(
                  "rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider border",
                  event.dayType === "sports"
                    ? "bg-amber-100 text-amber-950 border-amber-300"
                    : "bg-pink-100 text-rose border-pink-200",
                )}
              >
                {event.day} ({event.date})
              </span>
            </div>
            <h3 className="font-display text-xl font-extrabold text-ink sm:text-2xl">{event.name}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base">{event.description}</p>
            <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs text-plum/75">
              <span className="font-semibold text-ink">Incharge:</span>
              <span>{event.coordinator}</span>
              {event.S_coordinator && (
                <>
                  <span className="text-ink/30">•</span>
                  <span className="font-semibold text-ink">Student:</span>
                  <span>{event.S_coordinator}</span>
                </>
              )}
            </div>
          </div>

          <div className="flex w-full flex-col gap-2.5 sm:max-w-xs lg:w-56">
            {event.formLink ? (
              <FestButton
                href={event.formLink}
                target="_blank"
                rel="noopener noreferrer"
                variant="pink"
                className="w-full !py-2.5 text-sm font-bold shadow-[0_4px_0_0_#b51a5e] hover:shadow-[0_6px_0_0_#b51a5e]"
              >
                Register <ExternalLink className="h-4 w-4" />
              </FestButton>
            ) : (
              <FestButton
                to="/register"
                variant="pink"
                className="w-full !py-2.5 text-sm font-bold shadow-[0_4px_0_0_#b51a5e] hover:shadow-[0_6px_0_0_#b51a5e]"
              >
                Register <ExternalLink className="h-4 w-4" />
              </FestButton>
            )}
            {event.whatsappLink ? (
              <a
                href={event.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryBtnStyle}
              >
                <MessageCircle className="h-4 w-4 text-plum shrink-0" />
                <span>Join WhatsApp Group</span>
              </a>
            ) : null}
            <Dialog>
              <DialogTrigger asChild>
                <button
                  type="button"
                  className={secondaryBtnStyle}
                >
                  <Info className="h-4 w-4 text-plum shrink-0" />
                  <span>Rules & Regulations</span>
                </button>
              </DialogTrigger>
              <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto border-border bg-ivory text-ink">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-3 font-display text-2xl">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-xs">
                      <EventVisual name={event.name} category={event.category} className="h-full w-full" />
                    </div>
                    <span>{event.name}</span>
                  </DialogTitle>
                  <div className="mt-1 flex flex-wrap gap-2">
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider border",
                        event.dayType === "sports"
                          ? "bg-amber-100 text-amber-950 border-amber-300"
                          : "bg-pink-100 text-rose border-pink-200",
                      )}
                    >
                      {event.day} · {event.date}
                    </span>
                  </div>
                  <DialogDescription className="text-muted-foreground">
                    {event.description}
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-2 space-y-4">
                  <div>
                    <h4 className="mb-2 font-display text-lg font-bold text-rose">Incharge</h4>
                    <div className="rounded-2xl border border-ink/10 bg-white p-4 text-sm">
                      <p className="mb-2">
                        <span className="font-semibold">Event Incharge:</span> {event.coordinator}
                      </p>
                      {event.contactNumber && (
                        <p className={event.S_coordinator ? "mb-3" : ""}>
                          <span className="font-semibold">Contact:</span>{" "}
                          <span className="text-rose font-medium">{event.contactNumber}</span>
                        </p>
                      )}
                      {event.S_coordinator && (
                        <>
                          <p className="mb-2">
                            <span className="font-semibold">Student Coordinator:</span>{" "}
                            {event.S_coordinator}
                          </p>
                          {event.S_contactNumber && (
                            <p>
                              <span className="font-semibold">Contact:</span>{" "}
                              <span className="text-rose font-medium">{event.S_contactNumber}</span>
                            </p>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                  <div>
                    <h4 className="mb-2 font-display text-lg font-bold text-rose">
                      Rules & Regulations
                    </h4>
                    <div className="rounded-2xl border border-ink/10 bg-white p-4">
                      <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-ink/80">
                        {event.rules}
                      </pre>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
