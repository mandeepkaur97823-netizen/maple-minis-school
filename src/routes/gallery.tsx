import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Compass,
  Globe,
  HeartHandshake,
  Lightbulb,
  Settings,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AdmissionCta, IllustrativePhoto, PageIntro, SiteLayout } from "@/components/school-shared";
import { skillGalleryActivities, skillPillars } from "@/lib/school";

const categories = ["All", "Life & Safety", "Fitness & Focus", "Communication", "Practical Skills"] as const;
type GalleryCategory = (typeof categories)[number];
type SkillActivity = (typeof skillGalleryActivities)[number];

const pillarIcons = [Lightbulb, Compass, HeartHandshake, TrendingUp, Settings, Globe] as const;

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Skills & Activities Gallery | Maple Minis Canadian School" },
      {
        name: "description",
        content:
          "Explore future-ready life skills and enrichment activities at Maple Minis Canadian School in Bathinda.",
      },
      { property: "og:title", content: "Gallery | Maple Minis Canadian School" },
      { property: "og:description", content: "Building the skills today for tomorrow's world." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const [category, setCategory] = useState<GalleryCategory>("All");
  const [selectedActivity, setSelectedActivity] = useState<SkillActivity | null>(null);
  const filteredActivities = useMemo(
    () =>
      category === "All"
        ? skillGalleryActivities
        : skillGalleryActivities.filter((item) => item.category === category),
    [category],
  );

  return (
    <SiteLayout currentPage="gallery">
      <PageIntro
        eyebrow="Building Tomorrow's Skills"
        title="Building the skills today for tomorrow’s world."
        description="Practical, confidence-building activities that introduce independence, communication, safety awareness, and creative thinking."
        image={skillGalleryActivities[0]?.image ?? ""}
        alt="Child exploring outdoors with binoculars during Survival Class"
        isRealPhoto
      />
      <section className="section-block">
        <div className="site-container">
          <div className="gallery-toolbar" role="group" aria-label="Filter gallery activities">
            {categories.map((item) => (
              <Button
                key={item}
                type="button"
                variant={item === category ? "default" : "outline"}
                size="sm"
                aria-pressed={item === category}
                onClick={() => setCategory(item)}
              >
                {item}
              </Button>
            ))}
          </div>
          <div className="skill-gallery-grid">
            {filteredActivities.map((activity) => (
              <button
                type="button"
                className="skill-gallery-card"
                key={activity.title}
                onClick={() => setSelectedActivity(activity)}
                aria-label={`View ${activity.title}`}
              >
                <IllustrativePhoto
                  image={activity.image}
                  alt={`${activity.title} — ${activity.description}`}
                  isRealPhoto
                />
                <div className="skill-gallery-body">
                  <span className="skill-gallery-pill">
                    <span>{activity.title}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                  <p>{activity.description}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="skill-pillars-band">
            <div className="skill-pillars-banner">
              <ShieldCheck size={16} aria-hidden="true" />
              <span>Preparing Children for a <strong>Changing World</strong></span>
            </div>
            <div className="skill-pillars-grid">
              {skillPillars.map((pillar, index) => {
                const Icon = pillarIcons[index] ?? Lightbulb;
                return (
                  <div className="skill-pillar-item" key={pillar}>
                    <span className="skill-pillar-icon">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <strong>{pillar}</strong>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <AdmissionCta />
      <Dialog open={selectedActivity !== null} onOpenChange={(open) => !open && setSelectedActivity(null)}>
        <DialogContent className="gallery-dialog">
          {selectedActivity ? (
            <>
              <DialogHeader className="gallery-dialog-copy">
                <DialogTitle>{selectedActivity.title}</DialogTitle>
                <DialogDescription>{selectedActivity.description}</DialogDescription>
              </DialogHeader>
              <img src={selectedActivity.image} alt={selectedActivity.title} />
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </SiteLayout>
  );
}