import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock3,
  Gift,
  GraduationCap,
  HeartHandshake,
  House,
  Music,
  Palette,
  Puzzle,
  School,
  Snowflake,
  Sparkles,
  Star,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  AdmissionCta,
  AutoSwipePhotoSlider,
  IllustrativePhoto,
  ProgramCards,
  SectionIntro,
  SiteLayout,
} from "@/components/school-shared";
import {
  businessStructuredData,
  confirmedFacilities,
  directionsUrl,
  galleryImages,
  heroAdmissionConfig,
  heroPhotos,
  learningApproach,
  mapEmbedUrl,
  operatingHours,
  school,
  schoolPlaceHighlights,
  skillGalleryActivities,
  upcomingChristmasParty,
  welcomeCarouselPhotos,
} from "@/lib/school";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maple Minis Canadian School | Preschool in Bathinda" },
      { name: "description", content: "Explore play-based early learning, nursery, kindergarten and daycare at Maple Minis Canadian School in Bathinda, Punjab." },
      { property: "og:title", content: "Maple Minis Canadian School | Preschool in Bathinda" },
      { property: "og:description", content: "A welcoming early-learning journey for little learners in Bathinda, Punjab." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(businessStructuredData) }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteLayout currentPage="home">
      <section className="hero-admission-section" aria-labelledby="hero-admission-title">
        <div className="site-container hero-admission-grid">
          <div className="hero-admission-copy">
            <p className="hero-session-eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              <span>{heroAdmissionConfig.sessionBadge} • {heroAdmissionConfig.sessionYear}</span>
            </p>

            <h1 id="hero-admission-title">
              Little steps today, a brighter tomorrow.
            </h1>

            <p className="hero-admission-lead">
              Nurturing curiosity, confidence, and foundational skills through CBSE-aligned, Canadian and American play-based teaching practices in Bathinda.
            </p>

            <div className="hero-programs-box" aria-label="Our school programs for 2027-2028">
              <div className="hero-programs-header">
                <span className="hero-programs-label">{heroAdmissionConfig.programsLabel}</span>
                <span className="hero-programs-session">Session {heroAdmissionConfig.sessionYear}</span>
              </div>
              <div className="hero-program-pills">
                {heroAdmissionConfig.programTiers.map((tier, index) => {
                  const Icon = [HeartHandshake, Puzzle, GraduationCap][index] ?? Sparkles;
                  return (
                    <Link
                      key={tier.name}
                      to="/programs"
                      className="hero-program-pill"
                    >
                      <Icon size={15} aria-hidden="true" />
                      <span>{tier.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="hero-actions">
              <Button asChild className="cta-button">
                <Link to="/contact" hash="enquiry-form">
                  Enquire for Admission <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="cta-button">
                <Link to="/programs">Explore Our Programs</Link>
              </Button>
            </div>
          </div>

          <div className="hero-admission-visual">
            <div className="hero-visual-card">
              <div className="hero-visual-media">
                <img
                  src={heroAdmissionConfig.image}
                  alt={heroAdmissionConfig.alt}
                  fetchPriority="high"
                />
              </div>
              <div className="hero-visual-footer">
                <span className="hero-visual-motto">Play • Learn • Grow</span>
                <span className="hero-visual-location">Bathinda, Punjab</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block upcoming-party-section" aria-labelledby="upcoming-party-title">
        <div className="xmas-garland xmas-garland-left" aria-hidden="true">
          <svg viewBox="0 0 220 120" fill="none">
            <path d="M0 0 C55 34, 120 48, 210 18" stroke="#1f513b" strokeWidth="14" strokeLinecap="round" />
            <path d="M12 10 L34 38 M38 18 L54 50 M72 26 L84 58 M112 30 L118 62 M152 24 L162 52" stroke="#2d6a4f" strokeWidth="7" strokeLinecap="round" />
            <circle cx="54" cy="64" r="14" fill="#d49a2a" />
            <circle cx="50" cy="59" r="4" fill="#f7df94" />
            <circle cx="118" cy="74" r="16" fill="#b91c1c" />
            <circle cx="113" cy="69" r="4.5" fill="#fca5a5" />
            <circle cx="164" cy="58" r="11" fill="#e6b64c" />
            <circle cx="88" cy="36" r="4.5" fill="#dc2626" />
            <circle cx="136" cy="33" r="4.5" fill="#dc2626" />
          </svg>
        </div>
        <div className="xmas-garland xmas-garland-right" aria-hidden="true">
          <svg viewBox="0 0 220 120" fill="none">
            <path d="M220 0 C165 34, 100 48, 10 18" stroke="#1f513b" strokeWidth="14" strokeLinecap="round" />
            <path d="M208 10 L186 38 M182 18 L166 50 M148 26 L136 58 M108 30 L102 62 M68 24 L58 52" stroke="#2d6a4f" strokeWidth="7" strokeLinecap="round" />
            <circle cx="166" cy="64" r="14" fill="#d49a2a" />
            <circle cx="162" cy="59" r="4" fill="#f7df94" />
            <circle cx="102" cy="74" r="16" fill="#b91c1c" />
            <circle cx="97" cy="69" r="4.5" fill="#fca5a5" />
            <circle cx="56" cy="58" r="11" fill="#e6b64c" />
            <circle cx="132" cy="36" r="4.5" fill="#dc2626" />
            <circle cx="84" cy="33" r="4.5" fill="#dc2626" />
          </svg>
        </div>

        <div className="site-container">
          <div className="section-intro upcoming-party-intro">
            <p className="eyebrow upcoming-party-eyebrow">
              <Snowflake size={14} aria-hidden="true" /> {upcomingChristmasParty.eyebrow}
            </p>
            <h2 id="upcoming-party-title">{upcomingChristmasParty.title}</h2>
            <p>{upcomingChristmasParty.subtitle}</p>
          </div>

          <div className="upcoming-party-stage">
            <aside className="upcoming-side-panel" aria-label="Christmas celebration highlights">
              <div className="xmas-ornament-cluster" aria-hidden="true">
                <Snowflake className="xmas-flake xmas-flake-lg" size={28} />
                <Star className="xmas-star" size={20} fill="currentColor" />
                <Snowflake className="xmas-flake" size={20} />
              </div>
              <div className="xmas-side-card">
                <div className="xmas-side-tree" aria-hidden="true">
                  <svg viewBox="0 0 80 86" width="54" height="58" fill="none">
                    <polygon points="40,6 16,38 64,38" fill="#2d6a4f" />
                    <polygon points="40,22 10,56 70,56" fill="#1f513b" />
                    <polygon points="40,38 6,72 74,72" fill="#173e2d" />
                    <rect x="34" y="72" width="12" height="10" rx="2" fill="#7c4a2d" />
                    <circle cx="40" cy="6" r="4.5" fill="#eab308" />
                    <circle cx="32" cy="46" r="3.5" fill="#ef4444" />
                    <circle cx="50" cy="52" r="3.5" fill="#facc15" />
                    <circle cx="28" cy="64" r="3.5" fill="#facc15" />
                    <circle cx="52" cy="66" r="3.5" fill="#ef4444" />
                  </svg>
                </div>
                <h3>Festive Cheer &amp; Fun</h3>
                <ul className="xmas-highlight-list">
                  <li><Music size={16} aria-hidden="true" /> Festive Music &amp; Carols</li>
                  <li><Gift size={16} aria-hidden="true" /> Treats &amp; Holiday Surprises</li>
                  <li><Sparkles size={16} aria-hidden="true" /> Winter Games &amp; Celebration</li>
                </ul>
              </div>
              <div className="xmas-ornament-cluster xmas-cluster-bottom" aria-hidden="true">
                <Star className="xmas-star" size={16} fill="currentColor" />
                <Snowflake className="xmas-flake" size={22} />
              </div>
            </aside>

            <div className="upcoming-poster-frame">
              <div className="upcoming-poster-inner">
                <img
                  src={upcomingChristmasParty.image}
                  alt={upcomingChristmasParty.alt}
                  loading="lazy"
                />
              </div>
            </div>

            <aside className="upcoming-side-panel" aria-label="Christmas party date details">
              <div className="xmas-ornament-cluster" aria-hidden="true">
                <Snowflake className="xmas-flake" size={20} />
                <Star className="xmas-star" size={20} fill="currentColor" />
                <Snowflake className="xmas-flake xmas-flake-lg" size={28} />
              </div>
              <div className="xmas-side-card xmas-date-card">
                <span className="xmas-date-badge">
                  <Calendar size={15} aria-hidden="true" /> Save the Date
                </span>
                <strong className="xmas-date-value">{upcomingChristmasParty.date}</strong>
                <p>Get ready for a warm Christmas gathering with little learners, festive spirit, and joyful memories.</p>
                <Button asChild size="sm" className="cta-button xmas-rsvp-btn">
                  <Link to="/contact" hash="enquiry-form">
                    Enquire Now <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>
              <div className="xmas-ornament-cluster xmas-cluster-bottom" aria-hidden="true">
                <Snowflake className="xmas-flake" size={22} />
                <Star className="xmas-star" size={16} fill="currentColor" />
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section-block" aria-labelledby="welcome-title">
        <div className="site-container welcome-grid">
          <div className="content-copy">
            <p className="eyebrow"><HeartHandshake size={14} aria-hidden="true" /> Welcome to Maple Minis</p>
            <h2 id="welcome-title">Every child has a unique way of discovering the world.</h2>
            <p>At Maple Minis Canadian School, little learners are invited to explore, participate, communicate and grow through engaging learning experiences.</p>
            <Button asChild variant="link" className="mt-4 h-auto px-0 text-base">
              <Link to="/about">Discover our school <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
          <AutoSwipePhotoSlider photos={welcomeCarouselPhotos} className="welcome-slider" />
        </div>
      </section>

      <section className="section-block section-tint" aria-labelledby="programs-title">
        <div className="site-container">
          <SectionIntro
            eyebrow="A learning journey"
            title="A learning journey for every little one"
            description="Explore the programs offered at Maple Minis. Ask the school about eligibility, availability and timings."
          />
          <ProgramCards />
        </div>
      </section>

      <section className="section-block" aria-labelledby="approach-title">
        <div className="site-container approach-feature">
          <IllustrativePhoto
            image={galleryImages[1]?.image ?? heroPhotos.desktop}
            alt="Children sorting and exploring hands-on materials; illustrative image, not a school photograph"
            className="approach-photo"
          />
          <div className="content-copy">
            <p className="eyebrow"><BookOpen size={14} aria-hidden="true" /> Learning beyond the classroom</p>
            <h2 id="approach-title">Learning that invites little minds to explore.</h2>
            <p>Maple Minis blends CBSE-aligned education with Canadian and American play-based teaching practices. These describe the school’s approach and do not imply affiliation with an institution.</p>
            <ul className="approach-points">
              {learningApproach.slice(0, 6).map((item) => (
                <li key={item.name}><Sparkles size={15} aria-hidden="true" /> {item.name}</li>
              ))}
            </ul>
            <Link className="text-link" to="/learning">Explore our learning approach <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="section-block section-cream" aria-labelledby="place-title">
        <div className="site-container">
          <SectionIntro
            eyebrow="A place to grow"
            title="A place where little minds grow"
            description="A caring, structured setting with room for activity, play and growing independence."
          />
          <div className="grow-highlights-grid">
            {schoolPlaceHighlights.map((feature, index) => {
              const Icon = [HeartHandshake, Puzzle, Palette, GraduationCap, School, Clock3][index] ?? Sparkles;
              return (
                <article className={`grow-highlight-card grow-tone-${feature.tone}`} key={feature.title}>
                  <span className="grow-highlight-icon" aria-hidden="true">
                    <Icon size={24} strokeWidth={2.1} />
                  </span>
                  <div className="grow-highlight-copy">
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="mt-7 flex justify-center">
            <Button asChild variant="link" className="h-auto px-0 text-base">
              <Link to="/facilities">View facilities <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="section-block" aria-labelledby="gallery-title">
        <div className="site-container">
          <SectionIntro
            eyebrow="Skills & activities"
            title="Building the skills today for tomorrow’s world"
            description="Practical life skills, confidence, fitness, and creative activities showcased in our gallery."
          />
          <div className="gallery-preview-grid">
            {skillGalleryActivities.slice(0, 3).map((activity) => (
              <IllustrativePhoto
                key={activity.title}
                image={activity.image}
                alt={`${activity.title} — ${activity.description}`}
                isRealPhoto
              />
            ))}
          </div>
          <div className="mt-7 flex justify-center">
            <Button asChild variant="outline" className="cta-button">
              <Link to="/gallery">View gallery <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <AdmissionCta />

      <section className="section-block section-tint" aria-labelledby="location-title">
        <div className="site-container">
          <SectionIntro eyebrow="Come say hello" title="Find Maple Minis in Bathinda" description={school.address} />
          <div className="contact-grid">
            <div>
              <h3 className="mb-3 text-xl font-extrabold text-brand-navy" id="location-title">Weekly hours</h3>
              <div className="hours-table">
                {operatingHours.map((hours) => (
                  <div className="hours-row" key={hours.day}><span>{hours.day}</span><strong>{hours.display}</strong></div>
                ))}
              </div>
              <div className="contact-actions">
                <Button asChild className="cta-button">
                  <a href={directionsUrl} target="_blank" rel="noreferrer">Get directions <ArrowRight aria-hidden="true" /></a>
                </Button>
                <Button asChild variant="outline" className="cta-button">
                  <a href={`tel:${school.phoneHref}`}>Call school <ArrowRight aria-hidden="true" /></a>
                </Button>
              </div>
            </div>
            <iframe
              className="map-frame"
              src={mapEmbedUrl}
              title={`Map showing ${school.name} address in Bathinda`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
