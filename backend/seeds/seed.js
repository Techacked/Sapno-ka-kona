import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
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

const seed = async () => {
  await connectDB();

  // 1. Seed default Admin user
  const adminEmail = (process.env.ADMIN_EMAIL || "admin@sapnonkakona.com").toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin@123456";
  const adminName = process.env.ADMIN_NAME || "Admin";

  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    admin = await User.create({
      name: adminName,
      email: adminEmail,
      password: adminPassword,
      role: "admin",
      phone: "+91 9821713659",
      city: "Delhi",
    });
    console.log(`Created admin user: ${adminEmail}`);
  } else {
    console.log(`Admin user already exists: ${adminEmail}`);
  }

  // 2. Seed Services (idempotent upsert by slug)
  for (const service of servicesSeed) {
    await Service.findOneAndUpdate(
      { slug: service.slug },
      { $setOnInsert: service },
      { upsert: true, new: true }
    );
  }
  console.log(`Seeded ${servicesSeed.length} services.`);

  // 3. Seed Projects (idempotent upsert by slug)
  for (const project of projectsSeed) {
    await Project.findOneAndUpdate(
      { slug: project.slug },
      { $setOnInsert: { ...project, createdBy: admin._id } },
      { upsert: true, new: true }
    );
  }
  console.log(`Seeded ${projectsSeed.length} portfolio projects.`);

  // 4. Seed Reviews (only insert if none exist yet so we don't duplicate)
  const existingReviewCount = await Review.countDocuments();
  if (existingReviewCount === 0) {
    await Review.insertMany(reviewsSeed.map((r) => ({ ...r, approvedBy: admin._id })));
    console.log(`Seeded ${reviewsSeed.length} customer reviews.`);
  } else {
    console.log(`Reviews already exist (${existingReviewCount}), skipping.`);
  }

  await mongoose.disconnect();
  console.log("Seed completed successfully!");
};

seed().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
