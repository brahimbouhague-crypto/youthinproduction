export type Service = {
  slug: string;
  title: string;
  timecode: string;
  description: string;
  points: string[];
};

export const services: Service[] = [
  {
    slug: "photography",
    timecode: "00:00:01:00",
    title: "Photography",
    description:
      "Portrait, fashion and studio photography shot with a cinematic eye — every frame graded to feel like a still from a film.",
    points: ["Studio & on-location", "Full retouching pass", "48h preview gallery"],
  },
  {
    slug: "videography",
    timecode: "00:00:02:00",
    title: "Videography",
    description:
      "Narrative-driven video production, from concept to final grade, built for brands who want to be remembered.",
    points: ["Story & shot list", "Multi-camera capture", "Color graded delivery"],
  },
  {
    slug: "drone-footage",
    timecode: "00:00:03:00",
    title: "Drone Footage",
    description:
      "Licensed aerial cinematography that gives your project scale — sweeping establishing shots and tracking sequences.",
    points: ["Licensed FAA/CAA pilots", "4K/6K aerial capture", "Obstacle-mapped flight plans"],
  },
  {
    slug: "commercial-content",
    timecode: "00:00:04:00",
    title: "Commercial Content",
    description:
      "Product and brand campaigns engineered for conversion — built for web, social and out-of-home simultaneously.",
    points: ["Campaign concepting", "Multi-format cutdowns", "Usage-rights ready"],
  },
  {
    slug: "wedding-coverage",
    timecode: "00:00:05:00",
    title: "Wedding Coverage",
    description:
      "Full-day coverage that captures the ceremony as it actually happened — quietly, and without getting in the way.",
    points: ["Two-shooter teams", "Same-week highlight reel", "Heirloom album design"],
  },
  {
    slug: "events",
    timecode: "00:00:06:00",
    title: "Events",
    description:
      "Conferences, launches and live shows documented in real time, with same-day recap edits when you need them fast.",
    points: ["Live multi-angle capture", "Same-day recap cuts", "Photo + video bundles"],
  },
  {
    slug: "corporate",
    timecode: "00:00:07:00",
    title: "Corporate",
    description:
      "Leadership portraits, culture films and internal comms content that reflects the standard your brand holds itself to.",
    points: ["Executive portraiture", "Culture & recruiting films", "On-site or studio"],
  },
  {
    slug: "social-media-content",
    timecode: "00:00:08:00",
    title: "Social Media Content",
    description:
      "Native-feeling short-form content built around platform behaviour, not just resized down from a bigger shoot.",
    points: ["Vertical-first capture", "Batch content days", "Caption & hook writing"],
  },
  {
    slug: "photo-editing",
    timecode: "00:00:09:00",
    title: "Photo Editing",
    description:
      "Precision retouching and color work for existing image libraries — bring older shoots up to a current standard.",
    points: ["Skin & light retouch", "Consistent color science", "Bulk batch processing"],
  },
  {
    slug: "video-editing",
    timecode: "00:00:10:00",
    title: "Video Editing",
    description:
      "Post-production for footage you've already captured — editing, sound design and grading, handled end-to-end.",
    points: ["Story assembly", "Sound design & mix", "Broadcast-safe grading"],
  },
];

export type PortfolioItem = {
  id: string;
  title: string;
  category: "Wedding" | "Portrait" | "Fashion" | "Commercial" | "Events" | "Nature" | "Studio" | "Drone";
  timecode: string;
  image: string;
  height: "short" | "medium" | "tall";
};

const cat: PortfolioItem["category"][] = [
  "Wedding",
  "Portrait",
  "Fashion",
  "Commercial",
  "Events",
  "Nature",
  "Studio",
  "Drone",
];

const heights: PortfolioItem["height"][] = ["short", "medium", "tall"];

const portfolioSeeds = [
  "1500&auto=format&fit=crop&q=80&w=900&ixid=1",
];

export const portfolioItems: PortfolioItem[] = Array.from({ length: 16 }).map((_, i) => ({
  id: `work-${i + 1}`,
  title: [
    "Golden Hour Vows",
    "Studio Portrait Series",
    "Runway Motion",
    "Product Launch Film",
    "Live Summit Coverage",
    "Coastal Drone Pass",
    "Editorial Beauty",
    "Brand Anthem Film",
    "Rooftop Reception",
    "Founder Portrait",
    "Capsule Collection",
    "Keynote Recap",
    "Forest Canopy Aerial",
    "Loft Studio Session",
    "Street Style Edit",
    "City Skyline Aerial",
  ][i],
  category: cat[i % cat.length],
  timecode: `00:00:${String(i + 1).padStart(2, "0")}:00`,
  image: `https://images.unsplash.com/photo-${
    [
      "1519741497674-611481863552",
      "1522337660859-02fbefca4702",
      "1483985988355-763728e1935b",
      "1492684223066-81342ee5ff30",
      "1511578314322-379afb476865",
      "1500534623283-312aade485b7",
      "1552374196-c4e7ffc6e126",
      "1492691527719-9d1e07e534b4",
      "1519225421980-715cb0215aed",
      "1560250097-0b93528c311a",
      "1490578474895-699cd4e2cf59",
      "1475721027785-f74eccf877e2",
      "1441974231531-c6227db76b6e",
      "1483985988355-763728e1935b",
      "1483985988355-763728e1935b",
      "1449824913935-59a10b8d2000",
    ][i]
  }?${portfolioSeeds[0]}`,
  height: heights[i % heights.length],
}));

export type VideoItem = {
  id: string;
  title: string;
  client: string;
  duration: string;
  thumbnail: string;
};

export const videoItems: VideoItem[] = [
  { id: "v1", title: "Aether — Brand Film", client: "Aether Skincare", duration: "02:14", thumbnail: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=900" },
  { id: "v2", title: "Solstice Wedding Film", client: "Amel & Yusuf", duration: "05:41", thumbnail: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=900" },
  { id: "v3", title: "Northbound — Aerial Reel", client: "Northbound Travel", duration: "01:38", thumbnail: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&q=80&w=900" },
  { id: "v4", title: "Founders Series Ep. 03", client: "Loop Studio", duration: "08:12", thumbnail: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&q=80&w=900" },
  { id: "v5", title: "Summit Live Recap", client: "Rise Conference", duration: "03:05", thumbnail: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=900" },
  { id: "v6", title: "Capsule — Runway Edit", client: "Maison Noor", duration: "02:47", thumbnail: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=900" },
];

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Amel Haddad",
    role: "Bride, Solstice Wedding",
    quote:
      "They disappeared into the background all day and somehow still caught every moment that mattered. The film still makes us cry, in a good way.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Karim Benali",
    role: "Founder, Loop Studio",
    quote:
      "Our founder series finally looks like the company we're actually building. Every episode landed exactly on brief, on time.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Sara Idrissi",
    role: "Marketing Lead, Aether Skincare",
    quote:
      "The brand film outperformed every paid asset we ran last year. Youthin understood the product better than our own team did.",
    rating: 5,
  },
  {
    id: "t4",
    name: "Youssef Amrani",
    role: "Producer, Rise Conference",
    quote:
      "Same-day recap cuts sound impossible until you watch the crew work. Calm, fast, and the footage is genuinely beautiful.",
    rating: 5,
  },
];

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  image: string;
};

export const team: TeamMember[] = [
  { id: "m1", name: "Nadia Cherkaoui", role: "Creative Director", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600" },
  { id: "m2", name: "Omar Fassi", role: "Director of Photography", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600" },
  { id: "m3", name: "Lina Bouzid", role: "Lead Editor", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600" },
  { id: "m4", name: "Yassine El Amrani", role: "Drone Pilot", image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&q=80&w=600" },
];

export const stats = [
  { label: "Projects Delivered", value: 420, suffix: "+" },
  { label: "Happy Clients", value: 180, suffix: "+" },
  { label: "Years Experience", value: 9, suffix: "" },
  { label: "Awards Won", value: 14, suffix: "" },
];
