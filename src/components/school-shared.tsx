import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Sparkles,
  X,
} from "lucide-react";

import mapleTreeEmblem from "@/assets/maple-tree-emblem.png";
import { Button } from "@/components/ui/button";
import { operatingHours, programs, school, whatsappUrl } from "@/lib/school";

const navigation = [
  { to: "/", label: "Home", page: "home" },
  { to: "/about", label: "About Us", page: "about" },
  { to: "/programs", label: "Programs", page: "programs" },
  { to: "/learning", label: "Learning", page: "learning" },
  { to: "/facilities", label: "Facilities", page: "facilities" },
  { to: "/gallery", label: "Gallery", page: "gallery" },
  { to: "/contact", label: "Contact", page: "contact" },
] as const;

type SitePage = (typeof navigation)[number]["page"];

export function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <img src={mapleTreeEmblem} alt="" width={40} height={40} />
    </span>
  );
}

function BrandLink() {
  return (
    <Link className="brand-link" to="/" aria-label={`${school.name} home`}>
      <BrandMark />
      <span className="brand-wordmark">
        <strong>{school.shortName}</strong>
        <small>Canadian School</small>
      </span>
    </Link>
  );
}

function NavLinks({ currentPage, onNavigate }: { currentPage: SitePage; onNavigate?: () => void }) {
  return navigation.map((item) => (
    <Link
      key={item.page}
      to={item.to}
      className={item.page === currentPage ? "nav-link nav-link-current" : "nav-link"}
      aria-current={item.page === currentPage ? "page" : undefined}
      onClick={onNavigate}
    >
      {item.label}
    </Link>
  ));
}

function scrollToEnquiryIfPresent() {
  const form = document.getElementById("enquiry-form");
  if (form) {
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function SchoolHeader({ currentPage }: { currentPage: SitePage }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-topline">
        <span>
          <MapPin size={13} aria-hidden="true" /> Bathinda, Punjab
        </span>
        <a href={`tel:${school.phoneHref}`}>
          <Phone size={12} aria-hidden="true" /> {school.phoneDisplay}
        </a>
        <a href={whatsappUrl} target="_blank" rel="noreferrer">
          <MessageCircle size={12} aria-hidden="true" /> WhatsApp
        </a>
        {school.instagramUrl ? (
          <a href={school.instagramUrl} target="_blank" rel="noreferrer">
            <Instagram size={12} aria-hidden="true" /> Instagram
          </a>
        ) : null}
      </div>
      <div className="site-container header-row">
        <BrandLink />
        <nav className="desktop-nav" aria-label="Main navigation">
          <NavLinks currentPage={currentPage} />
        </nav>
        <div className="header-actions">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="header-social-btn header-social-whatsapp"
            aria-label="Message Maple Minis on WhatsApp"
            title="WhatsApp"
          >
            <MessageCircle size={17} aria-hidden="true" />
          </a>
          {school.instagramUrl ? (
            <a
              href={school.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="header-social-btn header-social-instagram"
              aria-label="Follow Maple Minis on Instagram"
              title="Instagram"
            >
              <Instagram size={17} aria-hidden="true" />
            </a>
          ) : null}
          <Button asChild size="sm" className="cta-button header-cta">
            <Link to="/contact" hash="enquiry-form" onClick={scrollToEnquiryIfPresent}>
              Enquire <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="mobile-menu-trigger"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>
      {mobileOpen ? (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          <NavLinks currentPage={currentPage} onNavigate={() => setMobileOpen(false)} />
          <div className="mobile-nav-quick">
            <a href={`tel:${school.phoneHref}`} onClick={() => setMobileOpen(false)}>
              <Phone size={15} aria-hidden="true" /> Call {school.phoneDisplay}
            </a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => setMobileOpen(false)}>
              <MessageCircle size={15} aria-hidden="true" /> WhatsApp
            </a>
            {school.instagramUrl ? (
              <a href={school.instagramUrl} target="_blank" rel="noreferrer" onClick={() => setMobileOpen(false)}>
                <Instagram size={15} aria-hidden="true" /> Instagram
              </a>
            ) : null}
          </div>
          <Button asChild className="cta-button mobile-nav-cta">
            <Link
              to="/contact"
              hash="enquiry-form"
              onClick={() => {
                setMobileOpen(false);
                scrollToEnquiryIfPresent();
              }}
            >
              Enquire for Admission <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </nav>
      ) : null}
    </header>
  );
}

function SchoolFooter() {
  return (
    <footer className="footer">
      <div className="site-container footer-main">
        <div className="footer-intro">
          <BrandLink />
          <p>
            A place for little learners to explore, participate, communicate and discover the joy
            of learning through play.
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          <nav className="footer-links" aria-label="Footer navigation">
            {navigation.slice(0, 6).map((item) => (
              <Link key={item.page} to={item.to}>{item.label}</Link>
            ))}
          </nav>
          <h3 className="mt-6">Programs</h3>
          <nav className="footer-links" aria-label="Programs">
            {programs.map((program) => (
              <Link key={program.slug} to="/programs">{program.name}</Link>
            ))}
          </nav>
        </div>
        <div className="footer-contact">
          <h3>Find us</h3>
          <p>{school.address}</p>
          <p>
            <a href={`tel:${school.phoneHref}`}>{school.phoneDisplay}</a>
            <br />
            <a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp enquiry</a>
            {school.instagramUrl ? (
              <>
                <br />
                <a href={school.instagramUrl} target="_blank" rel="noreferrer">Instagram (@mapleminisbathinda)</a>
              </>
            ) : null}
          </p>
          <div className="footer-hours" aria-label="School hours">
            {operatingHours.map((hours) => (
              <span key={hours.day}>{hours.day}: {hours.display}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="site-container">
          <span>© {new Date().getFullYear()} {school.name}</span>
          <span>Bathinda, Punjab, India</span>
        </div>
      </div>
    </footer>
  );
}

export function SiteLayout({ currentPage, children }: { currentPage: SitePage; children: ReactNode }) {
  return (
    <>
      <SchoolHeader currentPage={currentPage} />
      <main>{children}</main>
      <SchoolFooter />
      <Button
        asChild
        size="icon"
        className="whatsapp-float"
        aria-label="Send a WhatsApp enquiry to Maple Minis Canadian School"
      >
        <a href={whatsappUrl} target="_blank" rel="noreferrer">
          <MessageIcon />
        </a>
      </Button>
    </>
  );
}

function MessageIcon() {
  return <span aria-hidden="true" className="text-xl font-bold">W</span>;
}

export function SectionIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-intro">
      <p className="eyebrow"><Sparkles size={14} aria-hidden="true" /> {eyebrow}</p>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

export function IllustrativePhoto({
  image,
  alt,
  className = "",
  loading = "lazy",
  isRealPhoto = false,
}: {
  image: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
  isRealPhoto?: boolean;
}) {
  return (
    <figure className={`image-frame ${className}`}>
      <img src={image} alt={alt} loading={loading} />
      {isRealPhoto ? null : (
        <figcaption className="photo-note"><Sparkles size={12} aria-hidden="true" /> Illustrative image</figcaption>
      )}
    </figure>
  );
}

export function AutoSwipePhotoSlider({
  photos,
  className = "",
  intervalMs = 2600,
}: {
  photos: ReadonlyArray<{ image: string; alt: string }>;
  className?: string;
  intervalMs?: number;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [resetNonce, setResetNonce] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const slideCount = photos.length;

  useEffect(() => {
    if (slideCount <= 1) return;
    const timer = window.setInterval(() => {
      setIsTransitioning(true);
      setActiveIndex((prev) => (prev >= slideCount ? 1 : prev + 1));
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [slideCount, intervalMs, resetNonce]);

  useEffect(() => {
    if (activeIndex !== slideCount) return;
    const snapTimer = window.setTimeout(() => {
      setIsTransitioning(false);
      setActiveIndex(0);
    }, 680);
    return () => window.clearTimeout(snapTimer);
  }, [activeIndex, slideCount]);

  useEffect(() => {
    if (isTransitioning) return;
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setIsTransitioning(true);
      });
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [isTransitioning]);

  if (slideCount === 0) return null;

  const realIndex = activeIndex % slideCount;
  const extendedPhotos = slideCount > 1 ? [...photos, photos[0]!] : photos;

  const showPrev = () => {
    setIsTransitioning(true);
    setActiveIndex((prev) => (prev % slideCount === 0 ? slideCount - 1 : (prev % slideCount) - 1));
    setResetNonce((n) => n + 1);
  };

  const showNext = () => {
    setIsTransitioning(true);
    setActiveIndex((prev) => (prev >= slideCount ? 1 : prev + 1));
    setResetNonce((n) => n + 1);
  };

  return (
    <div
      className={`auto-photo-slider ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label="Maple Minis student activity showcase"
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        if (touchStartX.current === null) return;
        const deltaX = (event.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
        if (deltaX > 40) showPrev();
        else if (deltaX < -40) showNext();
        touchStartX.current = null;
      }}
    >
      <div
        className="auto-photo-track"
        style={{
          transform: `translateX(-${activeIndex * 100}%)`,
          transition: isTransitioning ? "transform 620ms cubic-bezier(0.22, 1, 0.36, 1)" : "none",
        }}
        onTransitionEnd={() => {
          if (activeIndex === slideCount) {
            setIsTransitioning(false);
            setActiveIndex(0);
          }
        }}
      >
        {extendedPhotos.map((photo, index) => (
          <div
            className="auto-photo-slide"
            key={`${photo.image}-${index}`}
            aria-hidden={index !== activeIndex}
          >
            <img
              src={photo.image}
              alt={photo.alt}
              loading={index === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}
      </div>

      {slideCount > 1 ? (
        <>
          <button
            type="button"
            className="slider-arrow slider-arrow-prev"
            onClick={showPrev}
            aria-label="Previous photo"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="slider-arrow slider-arrow-next"
            onClick={showNext}
            aria-label="Next photo"
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
          <div className="slider-dots" role="tablist" aria-label="Choose slide">
            {photos.map((photo, index) => (
              <button
                key={photo.image}
                type="button"
                role="tab"
                aria-selected={index === realIndex}
                aria-label={`Show photo ${index + 1} of ${slideCount}`}
                className={index === realIndex ? "slider-dot slider-dot-active" : "slider-dot"}
                onClick={() => {
                  setIsTransitioning(true);
                  setActiveIndex(index);
                  setResetNonce((n) => n + 1);
                }}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}

export function ProgramCards({ limit }: { limit?: number }) {
  const visiblePrograms = typeof limit === "number" ? programs.slice(0, limit) : programs;

  return (
    <div className="program-grid">
      {visiblePrograms.map((program) => (
        <article className="program-card" key={program.slug}>
          <IllustrativePhoto
            image={program.image}
            alt={program.isRealPhoto ? program.alt : `${program.alt}; not a Maple Minis school photo`}
            isRealPhoto={program.isRealPhoto}
          />
          <div className="program-card-copy">
            <h3>{program.name}</h3>
            <p>{program.summary}</p>
            <Link className="text-link" to="/programs">
              Learn more <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
  image,
  alt,
  isRealPhoto = false,
  imageClassName = "",
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  isRealPhoto?: boolean;
  imageClassName?: string;
}) {
  return (
    <section className="page-intro">
      <div className="site-container page-intro-grid">
        <div className="page-intro-copy">
          <p className="eyebrow"><Sparkles size={14} aria-hidden="true" /> {eyebrow}</p>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <IllustrativePhoto
          image={image}
          alt={isRealPhoto ? alt : `${alt}; illustrative image, not a school photograph`}
          className={imageClassName}
          isRealPhoto={isRealPhoto}
        />
      </div>
    </section>
  );
}

export function AdmissionCta() {
  return (
    <section className="admission-band">
      <div className="site-container admission-inner">
        <div>
          <p className="eyebrow"><Clock3 size={14} aria-hidden="true" /> Start a conversation</p>
          <h2>Give your child a happy start to learning.</h2>
          <p>Connect with Maple Minis to ask about programs and admission enquiries.</p>
        </div>
        <div className="admission-actions">
          <Button asChild className="cta-button">
            <a href={`tel:${school.phoneHref}`}><Phone aria-hidden="true" /> Call now</a>
          </Button>
          <Button asChild variant="secondary" className="cta-button">
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              WhatsApp <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function HoursList({ compact = false }: { compact?: boolean }) {
  return (
    <div className="hours-table" aria-label="Weekly operating hours">
      {operatingHours.map((hours) => (
        <div className="hours-row" key={hours.day}>
          <span>{hours.day}</span>
          <strong>{hours.display}</strong>
        </div>
      ))}
      {compact ? null : <p className="form-helper">Hours are shown as provided by the school.</p>}
    </div>
  );
}