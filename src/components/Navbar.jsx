import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ListIcon, XIcon } from "@phosphor-icons/react";
import Logo from "./ui/Logo";
import { heroImage, coverSizes } from "../lib/images";

const EASE = [0.22, 1, 0.36, 1];

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Treatments" },
];
const DRAWER_LINKS = [...NAV_LINKS, { to: "/contact", label: "Contact" }];

const PHONE = { href: "tel:+41761234567", label: "+41 76 123 45 67" };
const EMAIL = "physioplus@example.com";

const THEMES = {
  photo: {
    header: "border-white/20 bg-transparent",
    logo: "brightness-0 invert",
    brand: "text-white",
    focus: "focus-visible:outline-white",
    link: "text-white/80 decoration-transparent hover:text-white hover:decoration-white/50",
    linkActive: "text-white decoration-white",
    phone: "text-white/80 hover:text-white",
    cta: "bg-mauve-50 text-mauve-900 hover:bg-white",
    menuButton: "text-white hover:bg-white/10",
  },
  solid: {
    header: "border-mauve-300 bg-mauve-50/90 backdrop-blur-xl",
    logo: "",
    brand: "text-mauve-900",
    focus: "focus-visible:outline-mauve-800",
    link: "text-mauve-700 decoration-transparent hover:text-mauve-900 hover:decoration-mauve-300",
    linkActive: "font-medium text-mauve-900 decoration-mauve-900",
    phone: "text-mauve-700 hover:text-mauve-900",
    cta: "bg-mauve-800 text-white hover:bg-mauve-700",
    menuButton: "text-mauve-900 hover:bg-mauve-100",
  },
};

const DRAWER_FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mauve-50";

function isActive(pathname, path) {
  return path === "/" ? pathname === "/" : pathname.startsWith(path);
}

function Brand({ logoClassName, textClassName, loading }) {
  return (
    <>
      <Logo
        size="small"
        className={`h-8 w-auto ${logoClassName}`}
        loading={loading}
      />
      <span
        className={`font-display text-[1.6rem] leading-none ${textClassName}`}
      >
        Physio+
      </span>
    </>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const menuButtonRef = useRef(null);
  const wasOpen = useRef(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) {
      wasOpen.current = true;
    } else if (wasOpen.current) {
      wasOpen.current = false;
      menuButtonRef.current?.focus();
    }
  }, [open]);

  const theme = pathname === "/" && !scrolled ? THEMES.photo : THEMES.solid;
  const focusRing = `focus-visible:outline-2 focus-visible:outline-offset-4 ${theme.focus}`;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-500 ${theme.header}`}
      >
        <nav
          aria-label="Main"
          className="mx-auto grid h-[4.5rem] max-w-7xl grid-cols-[1fr_auto] items-center gap-6 px-5 sm:px-8 md:grid-cols-[1fr_auto_1fr] lg:px-12"
        >
          <Link
            to="/"
            aria-label="Physio+ home"
            className={`flex w-fit items-center gap-2.5 select-none ${focusRing}`}
          >
            <Brand
              logoClassName={`transition-[filter] duration-500 ${theme.logo}`}
              textClassName={`transition-colors duration-500 ${theme.brand}`}
              loading="eager"
            />
          </Link>

          <ul className="hidden items-center gap-9 md:flex">
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.to);
              return (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    aria-current={active ? "page" : undefined}
                    className={`font-ui text-sm underline decoration-1 underline-offset-[10px] transition-colors duration-300 ${focusRing} ${
                      active ? theme.linkActive : theme.link
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center justify-end gap-6">
            <a
              href={PHONE.href}
              className={`hidden font-ui text-sm transition-colors duration-300 lg:block ${focusRing} ${theme.phone}`}
            >
              {PHONE.label}
            </a>

            <Link
              to="/contact"
              className={`hidden rounded-full px-5 py-3 font-ui text-sm font-medium transition-colors duration-300 md:block ${focusRing} ${theme.cta}`}
            >
              Book an appointment
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              className={`-mr-3 flex size-12 items-center justify-center rounded-full transition-colors md:hidden ${focusRing} ${theme.menuButton}`}
            >
              <ListIcon size={24} aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open ? <MobileMenu pathname={pathname} onClose={close} /> : null}
      </AnimatePresence>
    </>
  );
}

function MobileMenu({ pathname, onClose }) {
  const reduceMotion = useReducedMotion();
  const closeButtonRef = useRef(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const slideIn = (delay) => ({
    initial: reduceMotion ? false : { opacity: 0, x: 24 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.4, delay, ease: EASE },
  });

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed inset-0 z-[55] bg-mauve-900/30 backdrop-blur-sm md:hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
      />

      <motion.aside
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        initial={reduceMotion ? { opacity: 0 } : { x: "100%" }}
        animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
        exit={reduceMotion ? { opacity: 0 } : { x: "100%" }}
        transition={{ duration: 0.45, ease: EASE }}
        className="fixed inset-y-0 right-0 z-[60] flex w-full flex-col overflow-hidden bg-mauve-900 md:hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <img
            src={heroImage.src}
            srcSet={heroImage.srcSet}
            sizes={coverSizes(heroImage, 2.2, [[null, "100vw"]])}
            alt=""
            className="h-full w-full object-cover object-[35%_50%]"
            decoding="async"
          />
          <div className="absolute inset-0 bg-mauve-900/75" />
        </div>

        <div className="relative z-10 flex h-[4.5rem] items-center justify-between border-b border-mauve-50/20 px-5 sm:px-8">
          <span className="flex items-center gap-2.5 select-none">
            <Brand
              logoClassName="brightness-0 invert"
              textClassName="text-mauve-50"
            />
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className={`-mr-3 flex size-12 items-center justify-center rounded-full text-mauve-50 transition-colors hover:bg-mauve-50/10 ${DRAWER_FOCUS}`}
          >
            <XIcon size={24} aria-hidden="true" />
          </button>
        </div>

        <nav
          aria-label="Mobile"
          className="relative z-10 flex flex-1 flex-col justify-end px-6 pb-10"
        >
          <ul className="space-y-1">
            {DRAWER_LINKS.map((link, index) => {
              const active = isActive(pathname, link.to);
              return (
                <motion.li key={link.to} {...slideIn(0.15 + index * 0.06)}>
                  <Link
                    to={link.to}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center py-2 font-display text-[2.5rem] font-light leading-none transition-colors duration-300 ${DRAWER_FOCUS} ${
                      active ? "text-white" : "text-white/75 hover:text-white"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-px bg-white transition-[width,margin] duration-300 ${
                        active ? "mr-4 w-8" : "mr-0 w-0"
                      }`}
                    />
                    {link.label}
                  </Link>
                </motion.li>
              );
            })}
          </ul>

          <motion.div {...slideIn(0.42)}>
            <Link
              to="/contact"
              onClick={onClose}
              className={`mt-10 flex w-full items-center justify-center rounded-full bg-mauve-50 px-7 py-4 font-ui text-sm font-medium text-mauve-900 transition-colors hover:bg-white ${DRAWER_FOCUS}`}
            >
              Book an appointment
            </Link>
          </motion.div>
        </nav>

        <div className="relative z-10 border-t border-mauve-50/20 px-6 py-6">
          <p className="font-ui text-sm text-mauve-200">Get in touch</p>
          <a
            href={`mailto:${EMAIL}`}
            className={`font-ui text-sm text-white underline decoration-mauve-50/30 underline-offset-4 transition-colors duration-300 hover:decoration-white ${DRAWER_FOCUS}`}
          >
            {EMAIL}
          </a>
        </div>
      </motion.aside>
    </>
  );
}
