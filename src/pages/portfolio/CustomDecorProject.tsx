import React from 'react';
import { ArrowRight } from 'lucide-react';

// Mock useNavigate for the CTA button to prevent errors in a single-file environment
const useNavigate = () => (path) => console.log(`Navigating to ${path}`);


const CeilingDesignGallery = () => {
  const navigate = useNavigate();
  
  // --- Ceiling design concepts ---
  const ceilingDesigns = [
    {
      category: "LUXURY LIVING",
      title: "Recessed Tray Ceiling with Cove Lighting",
      imageSrc: 'https://placehold.co/600x400/4F46E5/FFFFFF?text=Tray+Ceiling+Render',
      description: "A blend of classic depth and modern illumination, perfect for defining living and dining zones with soft, indirect lighting.",
    },
    {
      category: "CLASSIC ELEGANCE",
      title: "Detailed Coffered Ceiling in White",
      imageSrc: 'https://placehold.co/600x400/065F46/FFFFFF?text=Coffered+Detail',
      description: "Bringing architectural sophistication to formal spaces, featuring intricate woodwork and acoustic benefits.",
    },
    {
      category: "MODERN MINIMALISM",
      title: "Seamless Suspended Ceiling Design",
      imageSrc: 'https://placehold.co/600x400/C026D3/FFFFFF?text=False+Ceiling+Clean",', 
      description: "A clean, functional solution for hiding utilities and seamlessly integrating flush-mounted, shadow-gap lighting.",
    },
    {
      category: "RUSTIC CHARM",
      title: "Reclaimed Wood Plank Ceiling",
      imageSrc: 'https://placehold.co/600x400/92400E/FFFFFF?text=Wood+Plank+Texture',
      description: "Adding warmth and texture with tongue-and-groove planks, ideal for farmhouse, mountain, or Scandinavian aesthetic.",
    },
    {
      category: "ARCHITECTURAL IMPACT",
      title: "Dramatic Vaulted Ceiling",
      imageSrc: 'https://placehold.co/600x400/B91C1C/FFFFFF?text=Vaulted+Space',
      description: "Sloping upward to maximize vertical space and natural light, creating a grand and open atmosphere.",
    },
    {
      category: "INDUSTRIAL CHIC",
      title: "Exposed Beams with Metallic Finish",
      imageSrc: 'https://placehold.co/600x400/4B5563/FFFFFF?text=Exposed+Beam+Design',
      description: "Embracing raw, structural elements for a contemporary urban loft or industrial-style kitchen.",
    },
  ];

  // Data for the Ceiling Design Integration Process
  const lightingIntegrationSteps = [
    { id: 1, icon: '💡', title: 'Lighting Strategy', text: 'Mapping out recessed, cove, and accent lighting based on room usage for optimal ambiance.' },
    { id: 2, icon: '📐', title: 'Bespoke Framing', text: 'Custom structural design for layered looks like tray and coffered ceilings, ensuring precision.' },
    { id: 3, icon: '🎨', title: 'Material Finish', text: 'Curating the perfect palette of textures—from plaster to wood—to complement your space.' },
    { id: 4, icon: '⚙️', title: 'Seamless Integration', text: 'Expert concealment of all wiring, HVAC, and audio systems for a flawless, clean finish.' },
  ];


  // --- Card component ---
  const Card = ({ design }) => {
    return (
      <div 
        className="group bg-white rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
      >
        {/* Image Section */}
        <div className="relative overflow-hidden">
          <img 
            src={design.imageSrc} 
            alt={design.title} 
            className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105" 
            loading="lazy"
          />
          {/* Removed Photos Badge */}
        </div>

        {/* Text Content */}
        <div className="p-6">
          {/* Category Tag */}
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-2">{design.category}</p>
          
          {/* Project Title */}
          <h3 className="text-xl font-semibold text-gray-900 mb-3">{design.title}</h3>
          
          {/* Description */}
          <p className="text-sm text-gray-500 mb-4 line-clamp-2">{design.description}</p>
          
          {/* View Project Details Link */}
          <a href="#" className="flex items-center text-blue-600 hover:text-blue-800 transition-colors duration-300 font-medium text-sm mt-3">
            View Project Details 
            <ArrowRight className="w-4 h-4 ml-2" />
          </a>
        </div>
      </div>
    );
  };
  // --- END OF Card component ---


  return (
    <main className="min-h-screen container mx-auto px-4 py-12 sm:py-20">
      
      {/* --- REFINED Hero Heading UI --- */}
      <header className="text-center mb-16 max-w-4xl mx-auto">
        <p className="text-sm font-semibold uppercase text-blue-600 tracking-widest mb-2">Architectural Artistry</p>
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Elegance Elevated: <span className="text-blue-600">Ceiling Designs</span>
        </h1>
        <p className="max-w-3xl mx-auto text-xl text-gray-600">
          The ceiling is the fifth wall—a fundamental design element that dictates the mood, acoustic quality, and overall luxury of your interior space.
        </p>
      </header>

      {/* --- Gallery Grid Section (Now immediately after the header) --- */}
      <section className="mt-12">
        <h2 className="text-3xl font-semibold mb-8 border-b pb-2 text-gray-800">Conceptual Design Styles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ceilingDesigns.map((design, index) => (
            <Card key={index} design={design} />
          ))}
        </div>
      </section>

      {/* --- The Integration Process Section --- */}
      <section className="mt-20">
        <h2 className="text-3xl font-semibold text-center mb-12 text-gray-800">Our 4-Step Ceiling Integration Process</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {lightingIntegrationSteps.map((step) => (
            <div
              key={step.id}
              className="p-8 bg-white border border-blue-100 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 text-center"
            >
              <div className="text-4xl mb-4">{step.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600">{step.text}</p>
              {/* Step number on the bottom corner */}
              <p className="text-6xl font-extrabold text-blue-100 mt-4 opacity-5">{step.id}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- Call to Action (CTA) Section --- */}
      <div className="mt-20 text-center bg-gray-50 p-12 rounded-2xl shadow-2xl border border-gray-200">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Ready to Look Up to Your Dream Home?</h2>
        <p className="text-xl text-gray-600 mb-8">
          Discuss how custom ceiling and lighting designs can dramatically change your space.
        </p>
        <button
          onClick={() => navigate("/consultation")} // Mock navigation
          className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-4 px-10 rounded-full transition-colors duration-300 shadow-lg hover:shadow-xl uppercase tracking-wider"
        >
          Book a Design Consultation
        </button>
      </div>

    </main>
  );
};

// The main App component must be the default export
const App = () => {
    return <CeilingDesignGallery />;
}

export default App;
