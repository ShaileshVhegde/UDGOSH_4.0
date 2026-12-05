import { FestButton } from "@/components/fest/FestButton";
import { prefetchRoute } from "@/lib/prefetch";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { memo, useEffect, useState } from "react";
import { Link, useLocation } from "react-router";

const INSTITUTION_LOGO = "/kle%20left%20image.png";
const BCA_COLLEGE_LOGO = "/klebca%20right.jpg";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Events", path: "/events" },
  { name: "Schedule", path: "/schedule" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

export default memo(function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 12;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* College branding strip — warm ivory surface, balanced responsive alignment */}
      <header className="border-b border-ink/[0.08] bg-[#FAF5EB]/95 backdrop-blur-sm">
        <div className="fest-container py-1.5 sm:py-2 lg:py-2.5">
          <div className="flex items-center justify-between gap-2 sm:gap-5 lg:gap-7">
            {/* Left institutional logo (KLE Society) */}
            <div className="flex h-8 shrink-0 items-center justify-center sm:h-11 md:h-12 lg:h-14">
              <img
                src={INSTITUTION_LOGO}
                alt="KLE Society Institutional Logo"
                width={284}
                height={154}
                decoding="async"
                fetchPriority="high"
                className="h-full w-auto object-contain"
              />
            </div>

            {/* Center college heading with controlled width & prominent balanced typography */}
            <div className="min-w-0 max-w-3xl flex-1 px-1 sm:px-2 text-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-plum/80 sm:text-xs">
                KLE SOCIETY&apos;S
              </p>
              <h1 className="font-display text-[13px] min-[380px]:text-[14px] sm:text-xl md:text-2xl lg:text-[1.8rem] font-extrabold leading-tight tracking-[-0.015em] text-[#1B1120] text-balance">
                COLLEGE OF COMPUTER APPLICATION
              </h1>
              <div className="mt-0.5 flex items-center justify-center gap-1.5 text-[9px] font-bold tracking-wider text-rose sm:text-xs">
                <span className="hidden h-1 w-1 rounded-full bg-rose sm:inline-block" />
                <span>RLS COLLEGE, CORPORATION CIRCLE, DHARWAD</span>
                <span className="hidden h-1 w-1 rounded-full bg-rose sm:inline-block" />
              </div>
            </div>

            {/* Right KLE BCA Dharwad logo — sized to visually balance the left logo */}
            <div className="flex h-[3.75rem] w-[3.75rem] -my-3 shrink-0 items-center justify-center sm:h-20 sm:w-20 sm:-my-4 md:h-[5.5rem] md:w-[5.5rem] lg:h-24 lg:w-24">
              <img
                src={BCA_COLLEGE_LOGO}
                alt="KLE BCA Dharwad Logo"
                width={447}
                height={447}
                decoding="async"
                fetchPriority="high"
                className="pointer-events-none h-full w-auto max-w-full object-contain mix-blend-multiply"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Sticky festival navigation */}
      <nav
        className={cn(
          "sticky top-0 z-50 border-b transition-all duration-300",
          scrolled
            ? "border-border bg-ivory/95 shadow-[0_8px_30px_rgba(61,36,56,0.08)] backdrop-blur-md"
            : "border-transparent bg-ivory/80 backdrop-blur-sm",
        )}
      >
        <div className="fest-container">
          <div className="flex h-12 items-center justify-between sm:h-13 lg:h-14">
            <Link to="/" className="group flex items-center gap-2">

              <span className="font-display text-base font-extrabold tracking-tight text-ink sm:text-lg lg:text-xl">
                UDGOSH
              </span>

            </Link>

            <div className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onMouseEnter={() => prefetchRoute(link.path)}
                  onFocus={() => prefetchRoute(link.path)}
                  onTouchStart={() => prefetchRoute(link.path)}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-sm font-semibold transition-colors",
                    isActive(link.path)
                      ? "bg-blush text-rose"
                      : "text-muted-foreground hover:bg-white hover:text-ink",
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <FestButton
                to="/events"
                variant="pink"
                pulse
                className="ml-2 !px-4 !py-2 text-sm"
              >
                Register Now
              </FestButton>
            </div>

            <button
              type="button"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              onClick={() => setIsOpen((v) => !v)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-ink/10 bg-white text-ink lg:hidden"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-border bg-white lg:hidden"
            >
              <div className="fest-container space-y-1 py-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onMouseEnter={() => prefetchRoute(link.path)}
                    onFocus={() => prefetchRoute(link.path)}
                    onTouchStart={() => prefetchRoute(link.path)}
                    className={cn(
                      "block rounded-2xl px-4 py-3.5 text-base font-semibold",
                      isActive(link.path)
                        ? "bg-blush text-rose"
                        : "text-ink hover:bg-muted",
                    )}
                  >
                    {link.name}
                  </Link>
                ))}
                <FestButton to="/events" variant="pink" pulse className="mt-2 w-full">
                  Register Now
                </FestButton>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </nav>
    </>
  );
});
