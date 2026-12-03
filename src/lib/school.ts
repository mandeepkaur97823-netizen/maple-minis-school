import aboutGroupImage from "@/assets/about-group-celebration.jpg";
import aboutPlantingImage from "@/assets/about-planting-activity.jpg";
import classroomImage from "@/assets/classroom-exploration.webp";
import contactPtmImage from "@/assets/contact-ptm-meeting.jpg";
import creativeImage from "@/assets/creative-activities.webp";
import daycareActivityImage from "@/assets/daycare-activity.jpg";
import facilitiesActivityNestImage from "@/assets/facilities-activity-nest.jpg";
import facilitiesCookingImage from "@/assets/facilities-cooking-class.jpg";
import facilitiesLittleChefsImage from "@/assets/facilities-little-chefs.jpg";
import heroAdmissionBannerImage from "@/assets/hero-admission-banner.jpg";
import heroMapleMinisImage from "@/assets/hero-maple-minis.jpg";
import handsOnImage from "@/assets/hands-on-learning.webp";
import heroImage from "@/assets/hero-classroom.webp";
import heroMobileImage from "@/assets/hero-classroom-mobile.webp";
import learningOutdoorArtImage from "@/assets/learning-outdoor-art.jpg";
import learningPizzaParlourImage from "@/assets/learning-pizza-parlour.jpg";
import learningToddlerStep1Image from "@/assets/learning-toddler-step-1.jpg";
import learningToddlerStep2Image from "@/assets/learning-toddler-step-2.jpg";
import learningToddlerStep3Image from "@/assets/learning-toddler-step-3.jpg";
import lkgActivityImage from "@/assets/lkg-satellite-activity.jpg";
import nurseryActivityImage from "@/assets/nursery-activity.jpg";
import preNurseryActivityImage from "@/assets/pre-nursery-activity.jpg";
import programsWorkshopImage from "@/assets/programs-vegetable-workshop.jpg";
import rolePlayImage from "@/assets/role-play-learning.webp";
import skillCookingImage from "@/assets/skill-cooking.jpg";
import skillEnduranceImage from "@/assets/skill-endurance.jpg";
import skillFinanceImage from "@/assets/skill-finance.jpg";
import skillMediaImage from "@/assets/skill-media.jpg";
import skillMedicineImage from "@/assets/skill-medicine.jpg";
import skillRescueImage from "@/assets/skill-rescue.jpg";
import skillSpeakingImage from "@/assets/skill-speaking.jpg";
import skillSurvivalImage from "@/assets/skill-survival.jpg";
import toddlersHalloweenImage from "@/assets/toddlers-halloween-activity.jpg";
import ukgActivityImage from "@/assets/ukg-painting-activity.jpg";
import upcomingChristmasPartyImage from "@/assets/upcoming-christmas-party.jpg";
import welcomeBloodDonationImage from "@/assets/welcome-blood-donation.jpg";
import welcomeCrownPaintingImage from "@/assets/welcome-crown-painting.jpg";
import welcomeDigitalAppImage from "@/assets/welcome-digital-app.jpg";
import welcomeDigitalIndiaImage from "@/assets/welcome-digital-india.jpg";

export const school = {
  name: "Maple Minis Canadian School",
  shortName: "Maple Minis",
  phoneDisplay: "086997 99570",
  phoneHref: "+918699799570",
  whatsappNumber: "918699799570",
  whatsappMessage:
    "Hello Maple Minis Canadian School, I would like to know more about your programs and admission process.",
  address:
    "Jujhar, Ajit Road, opposite Model Town Phase 3, near Water Tank, Guru Teg Bahadar Nagar, Shaibzada Jujhar Singh Nagar, Bathinda, Punjab 151001",
  locality: "Bathinda",
  region: "Punjab",
  postalCode: "151001",
  countryCode: "IN",
  mapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=",
  mapsEmbedUrl: "https://maps.google.com/maps?q=",
  instagramUrl: "https://www.instagram.com/mapleminisbathinda?evlk=MXNrdTJmejA3ZTQzOA==",
};

export const addressQuery = encodeURIComponent(school.address);
export const directionsUrl = `${school.mapsSearchUrl}${addressQuery}`;
export const mapEmbedUrl = `${school.mapsEmbedUrl}${addressQuery}&output=embed`;
export const whatsappUrl = `https://wa.me/${school.whatsappNumber}?text=${encodeURIComponent(school.whatsappMessage)}`;

export const operatingHours = [
  { day: "Monday", display: "8:30 AM – 2:00 PM", opens: "08:30", closes: "14:00" },
  { day: "Tuesday", display: "8:30 AM – 6:00 PM", opens: "08:30", closes: "18:00" },
  { day: "Wednesday", display: "8:30 AM – 6:00 PM", opens: "08:30", closes: "18:00" },
  { day: "Thursday", display: "8:30 AM – 6:00 PM", opens: "08:30", closes: "18:00" },
  { day: "Friday", display: "8:30 AM – 6:00 PM", opens: "08:30", closes: "18:00" },
  { day: "Saturday", display: "8:30 AM – 6:00 PM", opens: "08:30", closes: "18:00" },
  { day: "Sunday", display: "Closed", closed: true },
];

export const heroPhotos = {
  desktop: heroAdmissionBannerImage,
  mobile: heroAdmissionBannerImage,
};

export const heroAdmissionConfig = {
  sessionBadge: "Admissions Open",
  sessionYear: "2027–2028",
  eyebrow: "Maple Minis Canadian School • Bathinda",
  programsLabel: "Our Programs",
  programTiers: [
    { name: "Toddler", tone: "rose" },
    { name: "Pre-Nursery", tone: "amber" },
    { name: "Nursery – Grade 3", tone: "teal" },
  ] as const,
  image: heroAdmissionBannerImage,
  alt: "Maple Minis Canadian School teacher and four uniformed students learning with colorful blocks beneath the Maple Minis Play Learn Grow logo wall",
};

export const upcomingChristmasParty = {
  eyebrow: "Upcoming Party",
  title: "Christmas Party Celebration",
  date: "25th December 2026",
  subtitle: "A joyful celebration filled with festive fun, music, treats and Christmas cheer!",
  image: upcomingChristmasPartyImage,
  alt: "Maple Minis Canadian School Christmas Party announcement for 25th December 2026",
};

export const welcomeCarouselPhotos = [
  {
    image: welcomeDigitalAppImage,
    alt: "Maple Minis student presenting a handmade smartphone apps costume during a school activity",
  },
  {
    image: welcomeDigitalIndiaImage,
    alt: "Maple Minis student presenting a Digital India fancy dress costume at a school event",
  },
  {
    image: welcomeBloodDonationImage,
    alt: "Maple Minis student presenting an awareness costume on stage during a school showcase",
  },
  {
    image: welcomeCrownPaintingImage,
    alt: "Maple Minis students wearing yellow paper crowns while painting on an easel board",
  },
];

export const programs = [
  {
    name: "Toddlers",
    image: toddlersHalloweenImage,
    alt: "Maple Minis Haunted House celebration setup with orange, black, and white balloons",
    isRealPhoto: true,
    summary: "A Spooktacular Celebration at Maple Minis! 🎃👻✨ Fun, Frights & Festive Memories!",
  },
  {
    name: "Pre-Nursery",
    image: preNurseryActivityImage,
    alt: "Maple Minis Pre-Nursery child exploring a hands-on nature craft activity",
    isRealPhoto: true,
    summary: "Tiny Hands, Big Creativity! 🌸✨ Exploring Nature Through Fun & Hands-On Learning!",
  },
  {
    name: "Nursery",
    image: nurseryActivityImage,
    alt: "Maple Minis Nursery students washing toy animals with soapy water during outdoor play",
    isRealPhoto: true,
    summary: "Splash, Scrub & Learn! Little Hands Enjoying Big Learning Adventures Through Play!",
  },
  {
    name: "LKG",
    image: lkgActivityImage,
    alt: "Maple Minis LKG students showcasing their handmade satellite models",
    isRealPhoto: true,
    summary: undefined as string | undefined,
  },
  {
    name: "UKG",
    image: ukgActivityImage,
    alt: "Maple Minis UKG students painting crafts with teacher guidance",
    isRealPhoto: true,
    summary: "Painting Beyond Limits! 🎨✨ Little Hands, Colourful Creations & Endless Imagination!",
  },
  {
    name: "Daycare",
    image: daycareActivityImage,
    alt: "Maple Minis Daycare child exploring a farm animal learning activity",
    isRealPhoto: true,
    summary: "Little Explorers, Big Discoveries! 🐄🌿 Learning About Farm Animals Through Fun & Play!",
  },
].map((program, index) => ({
  ...program,
  slug: program.name.toLowerCase().replaceAll(" ", "-"),
  index: String(index + 1).padStart(2, "0"),
  summary:
    program.summary ??
    "A learning option at Maple Minis. Ask the school about eligibility, availability and timings.",
}));

export const learningApproach = [
  {
    name: "Hands-On Learning",
    description: "Children explore ideas by handling, sorting, building and creating.",
  },
  {
    name: "Creative Role Play",
    description: "Mock markets and airports turn everyday ideas into shared stories.",
  },
  {
    name: "Alphabet Activities",
    description: "Sorting activities invite playful discovery of letters and language.",
  },
  {
    name: "Practical Life Skills",
    description: "Everyday activities offer opportunities to practise useful life skills.",
  },
  {
    name: "Personality Development",
    description: "Activities encourage participation, expression and growing confidence.",
  },
  {
    name: "English Communication",
    description: "Communication activities invite children to listen and share ideas.",
  },
  {
    name: "Table Etiquette",
    description: "Sessions introduce considerate habits in a shared table setting.",
  },
];

export const aboutIntroPhoto = {
  image: aboutGroupImage,
  alt: "Maple Minis teachers and students posing together on stage during a school celebration",
};

export const aboutStoryPhoto = {
  image: aboutPlantingImage,
  alt: "Maple Minis teacher guiding students as they plant a flowering sapling outdoors",
};

export const contactIntroPhoto = {
  image: contactPtmImage,
  alt: "Parent, student and Maple Minis teacher in a one-on-one parent-teacher conversation",
};

export const facilitiesIntroPhoto = {
  image: facilitiesCookingImage,
  alt: "Maple Minis teacher and students enjoying an indoor cooking class activity",
};

export const learningPagePhotos = {
  intro: {
    image: learningPizzaParlourImage,
    alt: "Maple Minis outdoor Pizza Parlour role-play activity setup with chef hats and toppings",
  },
  approach: {
    image: learningOutdoorArtImage,
    alt: "Maple Minis teachers guiding young students during an outdoor hands-on craft and painting activity",
  },
};

export const toddlerDiscoveryShowcase = {
  photos: [
    {
      image: learningToddlerStep1Image,
      alt: "Toddler stepping carefully along colourful footprint markers guided by a Maple Minis teacher",
    },
    {
      image: learningToddlerStep2Image,
      alt: "Toddler practising balance and concentration on pastel floor footprints with teacher support",
    },
    {
      image: learningToddlerStep3Image,
      alt: "Smiling toddler completing a playful gross-motor stepping trail at Maple Minis",
    },
  ],
  benefits: [
    { title: "Gross Motor Skills", tone: "pink" },
    { title: "Focus & Concentration", tone: "yellow" },
    { title: "Cognitive Development", tone: "green" },
    { title: "Balance & Coordination", tone: "sky" },
  ] as const,
};

export const programsIntroPhoto = {
  image: programsWorkshopImage,
  alt: "Maple Minis students taking part in an indoor Vegetable Harvesting Workshop sensory activity",
};

export const facilitiesSpacePhotos = [
  {
    image: facilitiesActivityNestImage,
    alt: "Maple Minis students in uniform engaged in a hands-on nest craft activity at an indoor activity table",
  },
  {
    image: facilitiesLittleChefsImage,
    alt: "Maple Minis students wearing chef hats and aprons holding a plate during a school culinary activity",
  },
];

export const confirmedFacilities = [
  "Air-conditioned classrooms",
  "Indoor activity areas",
  "Indoor play space",
  "Daycare options",
];

export const schoolPlaceHighlights = [
  {
    title: "Caring learning environment",
    description: "Warm, nurturing teachers and a safe, welcoming atmosphere for little learners.",
    tone: "rose",
  },
  {
    title: "Play-based learning",
    description: "Engaging puzzles, storytelling, and guided games that spark natural curiosity.",
    tone: "amber",
  },
  {
    title: "Experiential activities",
    description: "Hands-on sensory tables, art, role-play, and real-world exploration every week.",
    tone: "sky",
  },
  {
    title: "Personality development",
    description: "Builds confidence, manners, English communication, and joyful stage expression.",
    tone: "violet",
  },
  {
    title: "Indoor activity space",
    description: "Air-conditioned classrooms and dedicated activity zones designed for young children.",
    tone: "green",
  },
  {
    title: "Daycare options",
    description: "Structured after-school supervision and flexible care for busy families.",
    tone: "teal",
  },
] as const;

export const galleryImages = [
  { title: "A classroom moment", category: "Classroom", image: classroomImage },
  { title: "Exploring together", category: "Activities", image: handsOnImage },
  { title: "Learning through play", category: "Learning", image: rolePlayImage },
  { title: "Creative time", category: "Activities", image: creativeImage },
  { title: "A playful idea", category: "Indoor Play", image: rolePlayImage },
  { title: "A learning space", category: "School Environment", image: heroImage },
];

export const skillGalleryActivities = [
  {
    title: "Survival Class",
    category: "Life & Safety",
    description: "Builds problem-solving, independence and real-life safety skills.",
    image: skillSurvivalImage,
  },
  {
    title: "Endurance Class",
    category: "Fitness & Focus",
    description: "Develops fitness, focus, discipline and a never-give-up attitude.",
    image: skillEnduranceImage,
  },
  {
    title: "Emergency Medicine Class",
    category: "Life & Safety",
    description: "Teaches basic first-aid, care, responsibility and how to stay safe in everyday situations.",
    image: skillMedicineImage,
  },
  {
    title: "Rescue & Resuscitation Class",
    category: "Life & Safety",
    description: "Builds confidence to respond in emergencies and value for helping others.",
    image: skillRescueImage,
  },
  {
    title: "Public Speaking",
    category: "Communication",
    description: "Enhances communication, self-confidence and leadership skills.",
    image: skillSpeakingImage,
  },
  {
    title: "Media Training Class",
    category: "Communication",
    description: "Introduces creativity, storytelling and responsible use of modern media.",
    image: skillMediaImage,
  },
  {
    title: "Cooking Class",
    category: "Practical Skills",
    description: "Develops life skills, healthy eating habits and independence.",
    image: skillCookingImage,
  },
  {
    title: "Financial Literacy",
    category: "Practical Skills",
    description: "Builds early money management, decision-making and a sense of responsibility for the future.",
    image: skillFinanceImage,
  },
];

export const skillPillars = [
  "Critical Thinking",
  "Life Skills",
  "Responsibility & Empathy",
  "Confidence & Leadership",
  "Problem Solving",
  "Global Awareness",
];

export type EnquiryDetails = {
  parentName: string;
  phoneNumber: string;
  childName: string;
  program: string;
  message: string;
};

export function createEnquiryWhatsAppUrl(details: EnquiryDetails) {
  const message = [
    "Hello Maple Minis Canadian School, I would like to know more about admissions.",
    "",
    `Parent name: ${details.parentName}`,
    `Phone number: ${details.phoneNumber}`,
    `Child's name: ${details.childName}`,
    `Program interested in: ${details.program}`,
    `Message: ${details.message || "Not provided"}`,
  ].join("\n");

  return `https://wa.me/${school.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const businessStructuredData = {
  "@context": "https://schema.org",
  "@type": "Preschool",
  name: school.name,
  telephone: school.phoneHref,
  sameAs: school.instagramUrl ? [school.instagramUrl] : [],
  address: {
    "@type": "PostalAddress",
    streetAddress: school.address,
    addressLocality: school.locality,
    addressRegion: school.region,
    postalCode: school.postalCode,
    addressCountry: school.countryCode,
  },
  openingHoursSpecification: operatingHours
    .filter((hours) => !hours.closed)
    .map((hours) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${hours.day}`,
      opens: hours.opens,
      closes: hours.closes,
    })),
};