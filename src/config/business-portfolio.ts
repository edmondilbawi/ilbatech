import { getSitePath } from "@/config/site";

export const BUSINESS_PORTFOLIO_BASE_PATH = "/work/business-portfolio/demo";

export function getBusinessPortfolioPath(path = "") {
  const normalizedPath = path && !path.startsWith("/") ? `/${path}` : path;
  return getSitePath(`${BUSINESS_PORTFOLIO_BASE_PATH}${normalizedPath}`);
}

export type BusinessProjectCategory =
  | "Residential"
  | "Commercial"
  | "Hospitality";

export type DarFormImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type BusinessProject = {
  slug: string;
  title: string;
  category: BusinessProjectCategory;
  location: string;
  year: string;
  area: string;
  shortDescription: string;
  brief: string;
  designApproach: string;
  scope: string;
  mainImage: DarFormImage;
  detailImages: [DarFormImage, DarFormImage];
};

const imagePath = (filename: string) => `/images/dar-form/${filename}`;

export const BUSINESS_PROJECTS: BusinessProject[] = [
  {
    slug: "the-courtyard-residence",
    title: "The Courtyard Residence",
    category: "Residential",
    location: "Batroun, Lebanon",
    year: "2025",
    area: "320 m²",
    shortDescription:
      "A family home designed around natural light, privacy and outdoor living.",
    brief:
      "A contemporary family home connected to its surroundings while maintaining privacy.",
    designApproach:
      "Natural stone, timber and generous openings organized around a central courtyard.",
    scope: "Architectural concept · Interior design · Material selection",
    mainImage: {
      src: imagePath("courtyard-residence-main.jpg"),
      alt: "Historic limestone courtyard with arched openings and a central tree",
      width: 1400,
      height: 933,
    },
    detailImages: [
      {
        src: imagePath("courtyard-residence-detail-door.jpg"),
        alt: "Detailed arched doorway in a warm stone wall",
        width: 1200,
        height: 1600,
      },
      {
        src: imagePath("courtyard-residence-detail-interior.jpg"),
        alt: "Natural stone interior with arched openings and timber details",
        width: 1200,
        height: 1812,
      },
    ],
  },
  {
    slug: "olive-house",
    title: "Olive House",
    category: "Hospitality",
    location: "Beirut, Lebanon",
    year: "2024",
    area: "180 m²",
    shortDescription:
      "A welcoming dining space with a warm and understated identity.",
    brief:
      "A restaurant with comfortable seating, efficient circulation and a distinct identity.",
    designApproach:
      "Warm timber, layered lighting and balanced seating create an intimate dining atmosphere.",
    scope: "Interior design · Lighting concept · Furniture selection",
    mainImage: {
      src: imagePath("olive-house-main.jpg"),
      alt: "Contemporary restaurant interior with warm timber and ambient lighting",
      width: 1400,
      height: 933,
    },
    detailImages: [
      {
        src: imagePath("olive-house-detail-seating.jpg"),
        alt: "Intimate restaurant seating with dark timber and soft lighting",
        width: 1200,
        height: 1619,
      },
      {
        src: imagePath("olive-house-detail-table.jpg"),
        alt: "Restaurant table setting with ceramics and warm light",
        width: 1200,
        height: 1800,
      },
    ],
  },
  {
    slug: "the-workspace",
    title: "The Workspace",
    category: "Commercial",
    location: "Dbayeh, Lebanon",
    year: "2025",
    area: "240 m²",
    shortDescription: "A flexible workplace for collaboration and focused work.",
    brief: "A workplace accommodating different working styles.",
    designApproach:
      "Open collaboration areas combined with enclosed meeting rooms.",
    scope: "Space planning · Interior design · Technical documentation",
    mainImage: {
      src: imagePath("workspace-main.jpg"),
      alt: "Contemporary office interior with glass partitions and natural daylight",
      width: 1400,
      height: 1867,
    },
    detailImages: [
      {
        src: imagePath("workspace-detail-open-plan.jpg"),
        alt: "Open-plan workplace with bright workstations",
        width: 1200,
        height: 801,
      },
      {
        src: imagePath("workspace-detail-lounge.jpg"),
        alt: "Informal office lounge with neutral finishes and natural light",
        width: 1200,
        height: 800,
      },
    ],
  },
  {
    slug: "the-hillside-retreat",
    title: "The Hillside Retreat",
    category: "Residential",
    location: "Broummana, Lebanon",
    year: "2023",
    area: "260 m²",
    shortDescription: "A calm residential concept inspired by its surroundings.",
    brief:
      "A home prioritizing everyday comfort and connection to the landscape.",
    designApproach:
      "Natural textures, a neutral palette and generous openings emphasize the views.",
    scope: "Interior renovation · Material selection · Furniture design",
    mainImage: {
      src: imagePath("hillside-retreat-main.jpg"),
      alt: "Mountain living room with panoramic windows and a stone fireplace",
      width: 1400,
      height: 1866,
    },
    detailImages: [
      {
        src: imagePath("hillside-retreat-detail-bedroom.jpg"),
        alt: "Quiet bedroom with natural linen and timber furniture",
        width: 1200,
        height: 800,
      },
      {
        src: imagePath("hillside-retreat-detail-terrace.jpg"),
        alt: "Stone terrace overlooking a layered mountain landscape",
        width: 1200,
        height: 1600,
      },
    ],
  },
];

export type BusinessService = {
  id: "architecture" | "interior-design" | "renovation" | "design-coordination";
  title: string;
  description: string;
  items: string[];
};

export const BUSINESS_SERVICES: BusinessService[] = [
  {
    id: "architecture",
    title: "Architecture",
    description: "Buildings shaped around their context and the people who use them.",
    items: [
      "Site and context analysis.",
      "Architectural concepts.",
      "Planning and development.",
      "Technical documentation.",
    ],
  },
  {
    id: "interior-design",
    title: "Interior Design",
    description: "Functional and thoughtful interior spaces.",
    items: [
      "Space planning and concepts.",
      "Materials and finishes.",
      "Lighting and furniture.",
      "Interior drawings.",
    ],
  },
  {
    id: "renovation",
    title: "Renovation",
    description: "Reconsidering existing spaces to meet new needs.",
    items: [
      "Existing space assessment.",
      "Design proposals.",
      "Layout improvements.",
      "Finish specifications.",
    ],
  },
  {
    id: "design-coordination",
    title: "Design Coordination",
    description: "Supporting the transition from concept to execution.",
    items: [
      "Technical documentation.",
      "Contractor and supplier coordination.",
      "Material reviews.",
      "Site visits.",
    ],
  },
];

export const BUSINESS_FAQS = [
  {
    question: "What types of projects do you work on?",
    answer:
      "Residential architecture, commercial spaces, hospitality interiors and renovations.",
  },
  {
    question: "Can I contact you if I only have an initial idea?",
    answer:
      "Yes. An initial conversation helps us understand your needs and explore possible directions.",
  },
  {
    question: "How are your design fees determined?",
    answer: "Fees depend on the project scope, size and services required.",
  },
  {
    question: "How long does a project take?",
    answer:
      "The timeline varies according to its scale, complexity and requirements.",
  },
  {
    question: "Can you work with my existing contractor?",
    answer:
      "Yes. We can coordinate with your existing contractor and suppliers.",
  },
  {
    question: "Do you work on projects outside Beirut?",
    answer: "Yes. We consider projects throughout Lebanon.",
  },
] as const;

export const STUDIO_TEAM = [
  {
    name: "Rana Khoury",
    role: "Interior Architect",
    image: imagePath("team-rana-khoury.jpg"),
    alt: "Illustrative portrait of a professional wearing a black blazer",
    width: 800,
    height: 1000,
  },
  {
    name: "Tarek Nassar",
    role: "Project Architect",
    image: imagePath("team-tarek-nassar.jpg"),
    alt: "Illustrative portrait of a bearded professional wearing glasses",
    width: 800,
    height: 1066,
  },
  {
    name: "Maya Saade",
    role: "Materials & Styling",
    image: imagePath("team-maya-saade.jpg"),
    alt: "Illustrative portrait of a professional in an ivory blouse",
    width: 800,
    height: 1000,
  },
  {
    name: "Nour Haddad",
    role: "Client Relations",
    image: imagePath("team-nour-haddad.jpg"),
    alt: "Illustrative portrait of a Middle Eastern professional in an office",
    width: 800,
    height: 600,
  },
] as const;
