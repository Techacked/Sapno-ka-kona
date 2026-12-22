import "dotenv/config";
import mongoose from "mongoose";
import { User } from "../models/User.js";
import { Service } from "../models/Service.js";
import { Project } from "../models/Project.js";
import { Review } from "../models/Review.js";

const defaultProcessSteps = [
  {
    step: 1,
    icon: "🎨",
    title: "Conceptual Design",
    text: "We start with mood boards and 3D renderings to visualize your dream space.",
  },
  {
    step: 2,
    icon: "📐",
    title: "Space Planning",
    text: "Expert layout design to ensure maximum functionality and flow.",
  },
  {
    step: 3,
    icon: "🛋️",
    title: "Material Selection",
    text: "Curating the perfect palette of furniture, fabrics, and finishes.",
  },
  {
    step: 4,
    icon: "🛠️",
    title: "Execution & Installation",
    text: "Professional management of construction and final staging.",
  },
];

const servicesSeed = [
  {
    title: "Home Interiors",
    slug: "home-interiors",
    icon: "Home",
    description:
      "Transform your house into a dream home with our bespoke interior design solutions.",
    details:
      "Our home interior services include living room design, bedroom design, dining room setup, and complete home makeovers. We focus on creating spaces that reflect your personality while ensuring maximum comfort and functionality.",
    heroEyebrow: "Design Your Sanctuary",
    heroHeadline: "Transforming Houses",
    heroHighlight: "into Homes",
    startingPrice: "₹1,200 / sq. ft.",
    features: [
      "Living & Dining Room Styling",
      "Master & Guest Bedroom Suites",
      "Custom Wardrobes & Lighting",
      "End-to-End Turnkey Execution",
    ],
    processSteps: defaultProcessSteps,
    relatedCategory: "Residential",
    order: 1,
    isComingSoon: false,
    isActive: true,
  },
  {
    title: "Modular Kitchen",
    slug: "modular-kitchen",
    icon: "Utensils",
    description:
      "Modern, functional kitchens designed for your lifestyle and cooking needs.",
    details:
      "We design and install premium modular kitchens with smart storage solutions, high-quality materials, and contemporary designs. Our kitchens are built to last and make cooking a delightful experience.",
    heroEyebrow: "Smart Culinary Spaces",
    heroHeadline: "Transforming Kitchens",
    heroHighlight: "into Smart Spaces",
    startingPrice: "₹2,000 / sq. ft.",
    features: [
      "L-Shaped, U-Shaped & Island Layouts",
      "Soft-Close Hardware & Pull-Outs",
      "Waterproof BWP Cabinets",
      "Quartz & Granite Countertops",
    ],
    processSteps: defaultProcessSteps,
    relatedCategory: "Kitchen",
    order: 2,
    isComingSoon: false,
    isActive: true,
  },
  {
    title: "Office Design",
    slug: "office-design",
    icon: "Briefcase",
    description:
      "Create productive and inspiring workspaces for your business.",
    details:
      "From corporate offices to home offices, we design spaces that boost productivity and reflect your brand identity. Our designs incorporate ergonomic furniture, proper lighting, and efficient space utilization.",
    heroEyebrow: "Inspiring Workspaces",
    heroHeadline: "Designing Offices",
    heroHighlight: "Built for Focus",
    startingPrice: "₹1,800 / sq. ft.",
    features: [
      "Ergonomic Workstation Planning",
      "Acoustic Meeting & Conference Rooms",
      "Brand-Aligned Reception Areas",
      "Home Office Setups",
    ],
    processSteps: defaultProcessSteps,
    relatedCategory: "Office",
    order: 3,
    isComingSoon: false,
    isActive: true,
  },
  {
    title: "Renovation",
    slug: "renovation",
    icon: "Wrench",
    description:
      "Give your existing space a fresh new look with our renovation services.",
    details:
      "Whether it's a complete overhaul or minor updates, our renovation services breathe new life into your spaces. We handle everything from planning to execution, ensuring minimal disruption to your daily life.",
    heroEyebrow: "Refresh & Reimagine",
    heroHeadline: "Complete Space",
    heroHighlight: "Renovation",
    startingPrice: "Custom Quote",
    features: [
      "False Ceiling & Ambient Lighting",
      "Flooring, Painting & Wall Panelling",
      "Bathroom & Kitchen Remodeling",
      "Timeline-Driven Project Management",
    ],
    processSteps: defaultProcessSteps,
    relatedCategory: "Renovation",
    order: 4,
    isComingSoon: false,
    isActive: true,
  },
  {
    title: "Space Planning",
    slug: "space-planning",
    icon: "Layout",
    description:
      "Optimize your space with intelligent layout and design planning.",
    details:
      "Our space planning services ensure every square foot of your property is utilized efficiently. We create functional layouts that enhance flow, maximize storage, and improve the overall aesthetics of your space.",
    heroEyebrow: "Intelligent Layouts",
    heroHeadline: "Maximizing Every",
    heroHighlight: "Square Foot",
    startingPrice: "₹1,000 / sq. ft.",
    features: [
      "2D Zoning & Furniture Layouts",
      "Traffic Flow & Natural Light Optimization",
      "Vastu-Friendly Alignment Options",
      "Storage & Utility Integration",
    ],
    processSteps: defaultProcessSteps,
    relatedCategory: "Living Room",
    order: 5,
    isComingSoon: false,
    isActive: true,
  },
  {
    title: "360° Visible Design",
    slug: "360-visible-design",
    icon: "View",
    description:
      "Experience your space in immersive 360-degree virtual reality before construction.",
    details:
      "Coming soon — immersive virtual walkthroughs and 360° previews so you can walk through every room before execution begins.",
    heroEyebrow: "Immersive Preview",
    heroHeadline: "360° Visible",
    heroHighlight: "Design",
    startingPrice: "Coming Soon",
    features: [
      "Virtual Walkthroughs",
      "Material & Lighting Previews",
      "Real-time Style Comparisons",
    ],
    processSteps: [],
    relatedCategory: "Residential",
    order: 6,
    isComingSoon: true,
    isActive: true,
  },
];

const projectsSeed = [
  {
    title: "Modern Living Room",
    slug: "modern-living-room",
    category: "Residential",
    description:
      "Blending classic luxury with modern comfort through warm textures, statement lighting, and bespoke seating.",
    fullDetails:
      "A complete residential living room transformation crafted around natural light, tailored upholstery, sleek false ceiling accents, and layered ambient lighting designed for effortless hosting and everyday relaxation.",
    location: "South Delhi",
    area: "480 sq. ft.",
    budget: "₹7.5 Lakh",
    style: "Modern",
    completionYear: 2025,
    highlights: [
      "Custom plush sectional seating",
      "Layered warm cove & pendant lighting",
      "Marble-accented media console wall",
    ],
    images: [
      { url: "/images/living-room.jpg", caption: "Modern Living Room View", isPrimary: true },
      { url: "/images/dining-minimal.jpg", caption: "Adjacent Dining Area", isPrimary: false },
      { url: "/images/Celling-sleek.jpg", caption: "Sleek Ceiling Detail", isPrimary: false },
    ],
    featured: true,
    showOnHome: true,
    status: "published",
  },
  {
    title: "Contemporary Kitchen",
    slug: "contemporary-kitchen",
    category: "Kitchen",
    description:
      "High-end modular kitchen project with smart storage solutions, ergonomic zones, and sleek finishes.",
    fullDetails:
      "Engineered for modern Indian cooking, this contemporary modular kitchen features waterproof BWP cabinetry, soft-close corner carousels, under-cabinet task lighting, and durable quartz countertops.",
    location: "Gurgaon",
    area: "220 sq. ft.",
    budget: "₹4.8 Lakh",
    style: "Contemporary",
    completionYear: 2025,
    highlights: [
      "Soft-close tandem drawers & tall pantry",
      "Scratch-resistant quartz countertop",
      "Integrated chimney & LED profile lighting",
    ],
    images: [
      { url: "/images/kitchen.jpg", caption: "Contemporary Modular Kitchen", isPrimary: true },
      { url: "/images/dining-minimal.jpg", caption: "Open Dining Connection", isPrimary: false },
    ],
    featured: true,
    showOnHome: true,
    status: "published",
  },
  {
    title: "Home Office",
    slug: "home-office",
    category: "Office",
    description:
      "Compact and efficient home office setups tailored for deep focus and remote work comfort.",
    fullDetails:
      "Designed to transform a quiet corner into a high-productivity executive workspace with ergonomic seating, concealed cable management, acoustic wall accents, and daylight-friendly shelving.",
    location: "Noida",
    area: "180 sq. ft.",
    budget: "₹3.2 Lakh",
    style: "Minimalist",
    completionYear: 2024,
    highlights: [
      "Built-in floating desk & bookshelves",
      "Concealed wiring & ambient desk lamp",
      "Ergonomic workspace layout",
    ],
    images: [
      { url: "/images/home.jpg", caption: "Modern Home Office Setup", isPrimary: true },
      { url: "/images/living-room.jpg", caption: "Connected Living Zone", isPrimary: false },
    ],
    featured: true,
    showOnHome: true,
    status: "published",
  },
  {
    title: "Custom Decor Project",
    slug: "custom-decor-project",
    category: "Decor",
    description:
      "Architectural ceiling artistry, statement lighting, and bespoke decor elements tailored to your taste.",
    fullDetails:
      "The ceiling is the fifth wall — a fundamental design element that dictates mood, acoustic quality, and luxury. Explore our custom false ceilings, cove illumination, and curated decor pieces or submit your own design vision.",
    location: "Delhi NCR",
    area: "650 sq. ft.",
    budget: "₹6.0 Lakh",
    style: "Luxury",
    completionYear: 2025,
    highlights: [
      "Custom geometric gypsum ceiling",
      "Smart dimmable lighting scenes",
      "Hand-picked wall art & sculptural accents",
    ],
    images: [
      { url: "/images/decor.webp", caption: "Custom Decor Styling", isPrimary: true },
      { url: "/images/Celling-sleek.jpg", caption: "Designer Ceiling Lighting", isPrimary: false },
    ],
    featured: true,
    showOnHome: true,
    status: "published",
  },
  {
    title: "Scandinavian Master Bedroom",
    slug: "scandinavian-master-bedroom",
    category: "Bedroom",
    description: "Minimalist design focused on natural light, cozy textiles, and calming warmth.",
    fullDetails:
      "Soft neutral palettes paired with warm oak veneers, concealed wardrobes, and layered linens create a serene sanctuary for restful evenings.",
    location: "Vasant Kunj, Delhi",
    area: "310 sq. ft.",
    budget: "₹4.1 Lakh",
    style: "Minimalist",
    completionYear: 2024,
    highlights: ["Floor-to-ceiling sliding wardrobe", "Warm bedside pendant lights", "Sound-softening drapes"],
    images: [
      { url: "/images/bedroom-cozy.jpg", caption: "Scandinavian Master Bedroom", isPrimary: true },
    ],
    featured: false,
    showOnHome: false,
    status: "published",
  },
  {
    title: "Industrial Style Dining Area",
    slug: "industrial-style-dining-area",
    category: "Dining Room",
    description: "Exposed textures and clean lines designed for refined urban dining.",
    fullDetails:
      "A balanced fusion of raw architectural tones and refined modern furniture that elevates family meals and evening gatherings.",
    location: "Saket, Delhi",
    area: "240 sq. ft.",
    budget: "₹3.5 Lakh",
    style: "Contemporary",
    completionYear: 2024,
    highlights: ["Statement dining table & pendants", "Minimalist crockery unit", "Easy-care matte finishes"],
    images: [
      { url: "/images/dining-minimal.jpg", caption: "Minimalist Dining Space", isPrimary: true },
    ],
    featured: false,
    showOnHome: false,
    status: "published",
  },
  {
    title: "Modern Farmhouse Renovation",
    slug: "modern-farmhouse-renovation",
    category: "Renovation",
    description: "Complete home makeover creating a cozy, stylish, and timeless living environment.",
    fullDetails:
      "A comprehensive structural and aesthetic renovation replacing dated finishes with sunlit open spaces, custom millwork, and modern utilities.",
    location: "Chhatarpur, Delhi",
    area: "1,850 sq. ft.",
    budget: "₹24 Lakh",
    style: "Classic",
    completionYear: 2025,
    highlights: ["Full electrical & plumbing upgrade", "Custom timber ceilings", "Indoor-outdoor flow"],
    images: [
      { url: "/images/home-makeover-after.jpg", caption: "After Full Makeover", isPrimary: true },
      { url: "/images/living-room.jpg", caption: "Refreshed Living Space", isPrimary: false },
    ],
    featured: false,
    showOnHome: false,
    status: "published",
  },
  {
    title: "Luxury Spa-Like Bathroom",
    slug: "luxury-spa-bathroom",
    category: "Bathroom",
    description: "Rain showers, marble-inspired tiles, and ambient vanity lighting.",
    fullDetails:
      "Designed as a private boutique spa featuring frameless glass partitions, backlit mirrors, brushed metal fixtures, and moisture-resistant natural stone textures.",
    location: "Greater Kailash, Delhi",
    area: "120 sq. ft.",
    budget: "₹2.9 Lakh",
    style: "Luxury",
    completionYear: 2025,
    highlights: ["Overhead rain shower zone", "Backlit mirror vanity", "Anti-skid marble tiles"],
    images: [
      { url: "/images/bathroom-spa.jpg", caption: "Spa Bathroom View 1", isPrimary: true },
      { url: "/images/bathroom-spa2.jpg", caption: "Spa Bathroom View 2", isPrimary: false },
      { url: "/images/bathroom-spa3.jpg", caption: "Spa Bathroom View 3", isPrimary: false },
    ],
    featured: false,
    showOnHome: false,
    status: "published",
  },
];

const reviewsSeed = [
  {
    name: "Priya Sharma",
    location: "Mumbai",
    rating: 5,
    text: "Sapnon Ka Kona transformed our home beautifully! The attention to detail and professionalism was outstanding.",
    isApproved: true,
    featured: true,
    approvedAt: new Date(),
  },
  {
    name: "Rahul Verma",
    location: "Delhi",
    rating: 5,
    text: "Excellent service! They understood our vision perfectly and delivered beyond our expectations.",
    isApproved: true,
    featured: true,
    approvedAt: new Date(),
  },
  {
    name: "Anita Desai",
    location: "Bangalore",
    rating: 5,
    text: "The modular kitchen design is both functional and stunning. Highly recommend their services!",
    isApproved: true,
    featured: true,
    approvedAt: new Date(),
  },
  {
    name: "Vikram Singh",
    location: "Pune",
    rating: 5,
    text: "Professional team with creative ideas. Our office space looks amazing now!",
    isApproved: true,
    featured: true,
    approvedAt: new Date(),
  },
];

const args = process.argv.slice(2);
const apply = args.includes("--apply");
const createAdmin = args.includes("--create-admin");
const sampleReviews = args.includes("--local-reviews");

function check(condition, message) {
  if (!condition) {
    console.error(message);
    throw new Error("Seed check failed");
  }
}

async function plan(Model, rows) {
  const slugs = rows.map(row => row.slug);
  check(new Set(slugs).size === rows.length, "Duplicate seed slug.");
  const existing = await Model.find({ slug: { $in: slugs } }).select("slug status isActive").lean();
  const known = new Set(existing.map(row => row.slug));
  const missing = rows.filter(row => !known.has(row.slug)).map(row => new Model(row));
  for (const doc of missing) await doc.validate();
  const hidden = existing.filter(row => Model === Project ? row.status !== "published" : !row.isActive);
  console.log(Model.collection.name, "missing:", missing.length, "preserved:", existing.length, "hidden:", hidden.length);
  if (missing.length) console.log("Missing slugs:", missing.map(doc => doc.slug).join(", "));
  return missing;
}

async function insertMissing(Model, docs) {
  let count = 0;
  for (const doc of docs) {
    const now = new Date();
    // Keep even updatedAt unchanged if another writer inserted this slug since preview.
    const result = await Model.collection.updateOne(
      { slug: doc.slug },
      { $setOnInsert: { ...doc.toObject(), createdAt: now, updatedAt: now, __v: 0 } },
      { upsert: true }
    );
    count += result.upsertedCount;
  }
  console.log(Model.collection.name, "inserted:", count);
}

async function seed() {
  check(args.every(arg => ["--apply", "--create-admin", "--local-reviews"].includes(arg)), "Unknown seed option.");
  const { MONGODB_URI, SEED_EXPECTED_HOST, SEED_EXPECTED_DB, NODE_ENV } = process.env;
  check(MONGODB_URI, "Missing MONGODB_URI.");
  const target = new URL(MONGODB_URI);
  const host = target.host.toLowerCase();
  check(["mongodb:", "mongodb+srv:"].includes(target.protocol) && host, "Invalid MongoDB target.");
  check(SEED_EXPECTED_HOST?.toLowerCase() === host, "SEED_EXPECTED_HOST must match the URI host, including any port.");
  check(SEED_EXPECTED_DB && !["admin", "config", "local"].includes(SEED_EXPECTED_DB),
    "Set SEED_EXPECTED_DB to the intended application database.");
  check(!sampleReviews || (["development", "test"].includes(NODE_ENV) &&
    target.protocol === "mongodb:" && ["localhost", "127.0.0.1", "[::1]"].includes(target.hostname)),
    "Sample reviews require a local development or test database.");

  // Prevent Mongoose from issuing DDL during a preview or before target verification.
  await mongoose.connect(MONGODB_URI, { autoCreate: false, autoIndex: false, serverSelectionTimeoutMS: 15000 });
  const db = mongoose.connection.db;
  check(db.databaseName === SEED_EXPECTED_DB, "Connected database differs from SEED_EXPECTED_DB.");
  console.log(apply ? "Apply" : "Read-only preview", "Verified database:", db.databaseName, "Host matched.");
  const services = await plan(Service, servicesSeed);
  const projects = await plan(Project, projectsSeed);
  const reviews = sampleReviews && !(await Review.exists({})) ? reviewsSeed.map(row => new Review(row)) : [];
  for (const review of reviews) await review.validate();

  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  check(!createAdmin || email, "Set ADMIN_EMAIL to create an admin.");
  let admin = createAdmin ? await User.findOne({ email }) : await User.findOne({ role: "admin" });
  if (createAdmin && admin) check(admin.role === "admin", "Email belongs to a non-admin. No account changes allowed.");
  if (createAdmin && !admin) {
    const password = process.env.ADMIN_PASSWORD;
    check(password?.trim().length >= 16 && Buffer.byteLength(password) <= 72 &&
      new Set(password).size >= 8 && password.toLowerCase() !== email,
      "Use a randomly generated ADMIN_PASSWORD of at least 16 characters, at most 72 bytes.");
    admin = new User({ name: process.env.ADMIN_NAME || "Admin", email, password, role: "admin" });
    await admin.validate();
  }
  console.log("New admin:", Boolean(admin?.isNew), "Sample reviews:", reviews.length);
  if (!apply) return console.log("No writes. Use --apply only after confirming the target and plan.");

  if (admin?.isNew) await admin.save(); // User pre-save hook hashes the password.
  for (const project of projects) project.createdBy = admin?._id ?? null;
  await insertMissing(Service, services);
  await insertMissing(Project, projects);
  for (const review of reviews) {
    review.approvedBy = admin?._id ?? null;
    await review.save();
  }
  console.log("Seed complete.");
}

seed().finally(() => mongoose.disconnect()).catch(err => {
  // Driver errors and validation values may contain secrets.
  console.error(err.code === 11000 ? "Unique key conflict. Check existing records." :
    err.name === "ValidationError" ? "Schema validation failed. Check seed fields and admin settings." :
    "Seed stopped. Check target, connectivity, credentials and database permissions.");
  process.exitCode = 1;
});
