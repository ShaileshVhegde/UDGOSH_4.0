import PageShell from "@/components/fest/PageShell";
import SectionHeading from "@/components/fest/SectionHeading";
import { scheduleData, scheduleNote, type ScheduleItem } from "@/data/schedule";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { CalendarDays, MapPin } from "lucide-react";
import { useState } from "react";

function kindStyles(kind: ScheduleItem["kind"]) {
  switch (kind) {
    case "registration":
      return {
        rail: "bg-rose",
        badge: "bg-rose text-white",
        label: "Registration",
      };
    case "ceremony":
      return {
        rail: "bg-sunshine",
        badge: "bg-amber-200 text-amber-950",
        label: "Ceremony",
      };
    case "prize":
      return {
        rail: "bg-sunshine",
        badge: "bg-sunshine text-ink",
        label: "Finale",
      };
    case "conclusion":
      return {
        rail: "bg-plum",
        badge: "bg-plum text-white",
        label: "Closing",
      };
    case "greenroom-boys":
      return {
        rail: "bg-coral",
        badge: "bg-coral/30 text-ink",
        label: "Info",
      };
    case "greenroom-ladies":
      return {
        rail: "bg-rose",
        badge: "bg-blush text-rose",
        label: "Info",
      };
    default:
      return {
        rail: "bg-butter",
        badge: "bg-ink/5 text-ink",
        label: "Event",
      };
  }
}

export default function Schedule() {
  const [activeDay, setActiveDay] = useState<number | "all">("all");

  const displayedSchedule =
    activeDay === "all"
      ? scheduleData
      : scheduleData.filter((item) => item.day === activeDay);

  return (
    <PageShell>
      <div className="fest-container pb-16 pt-8 sm:pt-12">
        <SectionHeading
          eyebrow="Agenda"
          title="Event Agenda"
          subtitle="Two exciting days: Sports Day on 15 December & Cultural Day on 16 December 2026"
        />

        {/* Day selection tabs */}
        <div className="mb-8 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setActiveDay("all")}
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition",
              activeDay === "all"
                ? "bg-ink text-white shadow-xs"
                : "border border-ink/10 bg-white text-muted-foreground hover:text-ink",
            )}
          >
            <CalendarDays className="h-4 w-4" />
            <span>All Days (15 &amp; 16 Dec)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveDay(1)}
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition",
              activeDay === 1
                ? "bg-rose text-white shadow-xs"
                : "border border-ink/10 bg-white text-muted-foreground hover:text-rose",
            )}
          >
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span>Day 1: Sports Day (15 Dec 2026)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveDay(2)}
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition",
              activeDay === 2
                ? "bg-rose text-white shadow-xs"
                : "border border-ink/10 bg-white text-muted-foreground hover:text-rose",
            )}
          >
            <span className="h-2 w-2 rounded-full bg-rose" />
            <span>Day 2: Cultural Day (16 Dec 2026)</span>
          </button>
        </div>

        {/* Day distinction banner */}
        <div className="mb-6 grid gap-3 sm:grid-cols-2">
          <div
            onClick={() => setActiveDay(1)}
            className={cn(
              "cursor-pointer rounded-2xl border p-4 transition",
              activeDay === 1
                ? "border-amber-400 bg-amber-50/80 ring-2 ring-amber-300/40"
                : "border-amber-200/70 bg-gradient-to-br from-[#FFF9E6] to-[#FFF4C2]/40 hover:border-amber-300",
            )}
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-amber-200/80 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-amber-950">
                Day 1 · 15 December 2026
              </span>
              <span className="text-xs font-bold text-amber-900">Sports Events</span>
            </div>
            <p className="mt-2 font-display text-lg font-bold text-ink">
              Registration, Cricket &amp; Throwball
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">College Ground &amp; Sports Ground</p>
          </div>

          <div
            onClick={() => setActiveDay(2)}
            className={cn(
              "cursor-pointer rounded-2xl border p-4 transition",
              activeDay === 2
                ? "border-pink-400 bg-pink-50/80 ring-2 ring-pink-300/40"
                : "border-pink-200/70 bg-gradient-to-br from-[#FFF0F7] to-[#FFD6E8]/40 hover:border-pink-300",
            )}
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-pink-200/80 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-rose-950">
                Day 2 · 16 December 2026
              </span>
              <span className="text-xs font-bold text-rose">Cultural Events</span>
            </div>
            <p className="mt-2 font-display text-lg font-bold text-ink">
              Inauguration, Cultural Events &amp; Finale
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Dance, Singing, Fashion, Gaming, Digital &amp; Prize Distribution
            </p>
          </div>
        </div>

        {/* Mobile-first stacked agenda */}
        <div className="relative space-y-3">
          <div className="absolute bottom-4 left-[18px] top-4 w-px bg-border sm:left-[22px]" aria-hidden />

          {displayedSchedule.map((item, index) => {
            const styles = kindStyles(item.kind);
            return (
              <motion.article
                key={`${item.event}-${item.date}-${index}`}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10px" }}
                transition={{ duration: 0.3 }}
                className="relative grid grid-cols-[36px_1fr] gap-3 sm:grid-cols-[44px_1fr] sm:gap-4"
              >
                <div className="relative z-10 flex justify-center pt-5">
                  <span
                    className={cn(
                      "h-3.5 w-3.5 rounded-full ring-4 ring-ivory sm:h-4 sm:w-4",
                      styles.rail,
                    )}
                  />
                </div>

                <div
                  className={cn(
                    "rounded-[1.5rem] border border-ink/10 bg-white p-4 sm:p-5",
                    item.kind === "registration" && "bg-blush/40",
                    item.kind === "ceremony" && "bg-cream/80",
                    item.kind === "prize" && "bg-sunshine/30",
                    item.kind === "conclusion" && "bg-ivory",
                    item.kind.startsWith("greenroom") && "bg-cream",
                  )}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-ink/5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-plum">
                      Step {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em]",
                        styles.badge,
                      )}
                    >
                      {styles.label}
                    </span>
                    {item.dayLabel ? (
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider",
                          item.day === 1
                            ? "bg-amber-100 text-amber-900 border border-amber-200"
                            : "bg-pink-100 text-rose border border-pink-200",
                        )}
                      >
                        {item.dayLabel}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-2 font-display text-lg font-extrabold text-ink sm:text-xl">
                    {item.event}
                  </h3>
                  {item.details ? (
                    <p className="mt-1 text-sm text-muted-foreground">{item.details}</p>
                  ) : null}

                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-rose" />
                      {item.venue}
                    </span>
                    {item.date ? (
                      <span className="font-medium text-ink/80">{item.date}</span>
                    ) : null}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Desktop scan helper */}
        <div className="mt-10 hidden overflow-hidden rounded-[1.75rem] border border-ink/10 bg-white lg:block">
          <div className="grid grid-cols-[0.6fr_1.4fr_1fr_1fr] gap-0 border-b border-ink/10 bg-cream px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
            <span>Order</span>
            <span>Agenda Item</span>
            <span>Venue</span>
            <span>Date &amp; Day</span>
          </div>
          {displayedSchedule.map((item, index) => (
            <div
              key={`table-${item.event}-${item.date}-${index}`}
              className={cn(
                "grid grid-cols-[0.6fr_1.4fr_1fr_1fr] gap-0 border-b border-ink/5 px-5 py-3.5 text-sm last:border-b-0",
                index % 2 === 1 && "bg-ivory/70",
              )}
            >
              <span className="font-display font-bold text-rose">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="font-semibold text-ink">
                <span>{item.event}</span>
                {item.details ? (
                  <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                    {item.details}
                  </span>
                ) : null}
              </span>
              <span className="text-muted-foreground">{item.venue}</span>
              <span className="font-medium text-ink">
                {item.date ? `${item.date} (${item.day === 1 ? "Sports" : "Cultural"})` : "—"}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          {displayedSchedule.length} agenda items listed
          <br />
          {scheduleNote}
        </p>
      </div>
    </PageShell>
  );
}
