import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, HeartHandshake, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AdmissionCta, IllustrativePhoto, PageIntro, SectionIntro, SiteLayout } from "@/components/school-shared";
import { aboutIntroPhoto, aboutStoryPhoto } from "@/lib/school";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Maple Minis Canadian School | Bathinda" },
      { name: "description", content: "Learn about Maple Minis Canadian School’s child-centred, play-based approach to early learning in Bathinda." },
      { property: "og:title", content: "About Maple Minis Canadian School" },
      { property: "og:description", content: "Growing curious minds through exploration, communication and play in Bathinda." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout currentPage="about">
      <PageIntro
        eyebrow="About Maple Minis"
        title="Growing curious minds, one little step at a time."
        description="Maple Minis Canadian School creates opportunities for little learners to explore, participate, communicate and develop through engaging experiences."
        image={aboutIntroPhoto.image}
        alt={aboutIntroPhoto.alt}
        imageClassName="about-intro-frame"
        isRealPhoto
      />
      <section className="section-block">
        <div className="site-container about-story-grid">
          <div className="content-copy">
            <p className="eyebrow"><HeartHandshake size={14} aria-hidden="true" /> A caring place to learn</p>
            <h2>Learning through exploration and play.</h2>
            <div className="prose-stack">
              <p>Every child has a unique way of discovering the world. Maple Minis offers a structured, child-friendly environment where children can explore ideas and take part in practical, creative activities.</p>
              <p>The school’s approach blends CBSE-aligned education with Canadian and American play-based teaching practices. This describes the teaching approach and does not indicate an institutional affiliation.</p>
              <p>Experiential activities, role-play, alphabet sorting, practical life skills, personality development, table etiquette and English communication are part of the learning approach.</p>
            </div>
            <Button asChild variant="link" className="mt-4 h-auto px-0 text-base">
              <a href="#about-enquiry">Talk with the school <ArrowRight aria-hidden="true" /></a>
            </Button>
          </div>
          <IllustrativePhoto
            image={aboutStoryPhoto.image}
            alt={aboutStoryPhoto.alt}
            className="about-story-photo"
            isRealPhoto
          />
        </div>
      </section>
      <section className="section-block section-cream">
        <div className="site-container">
          <SectionIntro eyebrow="A child-centred approach" title="Small discoveries can open up big ideas." description="A welcoming, structured learning environment makes room for little learners to participate, practise and communicate." />
          <div className="feature-strip">
            <div className="feature-item"><span className="feature-icon"><Sparkles size={20} aria-hidden="true" /></span><strong>Explore through play</strong></div>
            <div className="feature-item"><span className="feature-icon"><HeartHandshake size={20} aria-hidden="true" /></span><strong>Learn by participating</strong></div>
            <div className="feature-item"><span className="feature-icon"><ArrowRight size={20} aria-hidden="true" /></span><strong>Grow through communication</strong></div>
          </div>
        </div>
      </section>
      <div id="about-enquiry"><AdmissionCta /></div>
    </SiteLayout>
  );
}