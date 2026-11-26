import { useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MapPin, Menu, UserRound, X, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

type NavItem = { label: string; href: string };
type SocialItem = NavItem & { icon: LucideIcon };

export interface MinimalistHeroProps {
  logoText: string;
  navLinks: NavItem[];
  mainText: string;
  readMoreLink: string;
  imageSrc: string;
  imageAlt: string;
  overlayText: { part1: string; part2: string };
  socialLinks: SocialItem[];
  locationText: string;
  className?: string;
}

export function MinimalistHero({
  logoText, navLinks, mainText, readMoreLink, imageSrc, imageAlt,
  overlayText, socialLinks, locationText, className,
}: MinimalistHeroProps) {
  const menuId = useId();
  const menuButton = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [failedImage, setFailedImage] = useState<string>();
  const reducedMotion = useReducedMotion();

  const enter = (delay: number) => ({
    initial: reducedMotion ? false as const : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : delay },
  });

  return (
    <section id="home" className={cn('mx-auto flex min-h-svh max-w-[100rem] flex-col px-6 pt-6 pb-5 sm:px-10 lg:px-16', className)}>
      <header
        className="relative z-20 flex items-center justify-between border-b border-primary/20 pb-5"
        onKeyDown={(event) => {
          if (event.key === 'Escape' && menuOpen) {
            setMenuOpen(false);
            menuButton.current?.focus();
          }
        }}
      >
        <a href="#home" className="grid size-11 place-items-center rounded-full border border-primary/30 font-bold text-primary">{logoText}</a>
        <button
          ref={menuButton}
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls={menuId}
          className="grid size-11 cursor-pointer place-items-center rounded-full border border-primary/30 text-primary md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav
          id={menuId}
          aria-label="Main navigation"
          className={cn('absolute top-full right-0 mt-2 min-w-40 flex-col gap-2 rounded-xl border border-primary/20 bg-background p-3 md:static md:mt-0 md:flex md:flex-row md:gap-8 md:border-0 md:p-0', menuOpen ? 'flex' : 'hidden')}
        >
          {navLinks.map(({ label, href }) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)} className="rounded px-3 py-2 text-sm font-semibold text-foreground/75 hover:text-primary md:px-0">{label}</a>
          ))}
        </nav>
      </header>

      <div className="grid flex-1 items-center gap-8 py-12 text-center md:grid-cols-[1fr_1.25fr_1fr] md:gap-4 md:text-left">
        <motion.h1 {...enter(0.2)} className="text-[clamp(3.5rem,8vw,9rem)] leading-[0.86] font-bold tracking-[-0.08em] md:order-3">
          {overlayText.part1}<br /><span className="text-primary">{overlayText.part2}</span>
        </motion.h1>

        <motion.div {...enter(0.05)} className="relative mx-auto grid aspect-square w-full max-w-[28rem] place-items-center rounded-full bg-accent p-[6%] ring-1 ring-primary/20 md:order-2">
          {failedImage === imageSrc ? (
            <span role="img" aria-label={imageAlt} className="grid size-full place-items-center rounded-full bg-primary/10 text-primary">
              <UserRound aria-hidden="true" className="size-1/3" />
            </span>
          ) : (
            <img src={imageSrc} alt={imageAlt} width={1159} height={1159} onError={() => setFailedImage(imageSrc)} className="size-full rounded-full object-cover" />
          )}
        </motion.div>

        <motion.div {...enter(0.3)} className="mx-auto max-w-xs md:order-1 md:mx-0">
          <p className="text-xs font-bold tracking-[0.16em] text-primary uppercase">Java Full-Stack Developer</p>
          <p className="mt-4 text-base leading-relaxed text-foreground/80">{mainText}</p>
          <a href={readMoreLink} className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
            Read More <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </motion.div>
      </div>

      <motion.footer {...enter(0.35)} className="flex flex-wrap items-center justify-between gap-3 border-t border-primary/20 pt-4">
        <div className="flex gap-2">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a key={label} href={href} aria-label={label} className="grid size-11 place-items-center rounded-full border border-primary/25 text-primary hover:bg-accent">
              <Icon aria-hidden="true" className="size-5" />
            </a>
          ))}
        </div>
        <p className="flex items-center gap-2 text-sm font-medium"><MapPin aria-hidden="true" className="size-4 text-primary" />{locationText}</p>
      </motion.footer>
    </section>
  );
}
