import React from 'react';
import { useNavigate } from 'react-router-dom';
const ModularKitchen = () => {
  const navigate = useNavigate();
  // --- UPDATED Placeholder data for the interior design images ---
  const interiorImages = [
    { id: 1, src: '/images/living-room.jpg', alt: 'Chic Parisian Living Room', category: 'Living Room', description: 'Blending classic luxury with modern comfort.' },
    { id: 2, src: '/images/bedroom-cozy.jpg', alt: 'Scandinavian Master Bedroom', category: 'Bedroom', description: 'Minimalist design focused on natural light and warmth.' },
    { id: 3, src: '/images/dining-minimal.jpg', alt: 'Industrial Style Dining Area', category: 'Dining Room', description: 'Exposed materials and clean lines for urban dining.' },
    { id: 4, src: '/images/home-makeover-after.jpg', alt: 'Full Home Renovation: Modern Farmhouse', category: 'Home Makeovers', description: 'Complete transformation creating a cozy, stylish home.' },
    { id: 5, src: '/images/Celling-sleek.jpg', alt: 'Celling Design', category: 'celling(befor & after) ', description: 'Elegance Elevated — Inspired Ceiling Designs.' },
    { id: 6, src: '/images/bathroom-spa.jpg', alt: 'Luxury Spa-Like Bathroom', category: 'Bathrooms', description: 'Rain showers, marble tiles, and ambient lighting.' },
  ];

  // --- NEW data for the Service/Process cards ---
  const serviceSteps = [
    { id: 1, icon: '🎨', title: 'Conceptual Design', text: 'We start with mood boards and 3D renderings to visualize your dream space.' },
    { id: 2, icon: '📐', title: 'Space Planning', text: 'Expert layout design to ensure maximum functionality and flow.' },
    { id: 3, icon: '🛋️', title: 'Material Selection', text: 'Curating the perfect palette of furniture, fabrics, and finishes.' },
    { id: 4, icon: '🛠️', title: 'Execution & Installation', text: 'Professional management of construction and final staging.' },
  ];

  return (
    <main className="min-h-screen container mx-auto px-4 py-20">
      {/* --- REFINED Hero Heading UI --- */}
      <div className="text-center mb-16">
        <p className="text-sm font-semibold uppercase text-blue-600 tracking-widest mb-2">Design Your Sanctuary</p>
        <h1 className="text-5xl md:text-6xl font-heading font-extrabold text-gray-900 mb-4">
          Transforming Kitchens <span className="text-blue-600">  Into </span> <h1><span className="text-blue-600">
            Smart Space</span></h1>
        </h1>
        <p className="max-w-3xl mx-auto text-xl text-gray-600">
          Our dedicated interior services focus on creating spaces that reflect your personality while ensuring maximum comfort, aesthetics, and lasting functionality.
        </p>
      </div>

      {/* --- Image Gallery Section (Now with 6 cards) --- */}
      <section className="mt-12">
        <h2 className="text-3xl font-heading font-semibold mb-8 border-b pb-2">Recent Design Portfolio</h2>

        {/* Grid Container for the Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {interiorImages.map((image) => (
            // Individual Image Card/Container
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 bg-white border border-gray-100"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-72 object-cover object-center transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />

              {/* Image Info/Details Box */}
              <div className="p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-blue-600 mb-1">{image.category}</p>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{image.alt}</h3>
                <p className="text-sm text-gray-500">{image.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- NEW DIV CARDS: The Design Process Section --- */}
      <section className="mt-20">
        <h2 className="text-3xl font-heading font-semibold text-center mb-12">Our Simple 4-Step Design Process</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {serviceSteps.map((step) => (
            <div
              key={step.id}
              className="p-8 bg-white border border-blue-100 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 text-center"
            >
              <div className="text-4xl mb-4">{step.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600">{step.text}</p>
              <p className="text-6xl font-extrabold text-blue-100 mt-4 opacity-5">{step.id}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- Call to Action (CTA) Section - UPDATED COLORS --- */}
      <div className="mt-20 text-center bg-gray-50 p-12 rounded-2xl shadow-2xl border border-gray-200">
        <h2 className="text-4xl font-heading font-bold text-gray-900 mb-4">Ready for a Kitchen Transformation?</h2>
        <p className="text-xl text-gray-600 mb-8">
          Contact us today for a free consultation and let's start designing your dream space.
        </p>
        <button
          onClick={() => navigate("/booking")}
          className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-4 px-10 rounded-full transition-colors duration-300 shadow-lg hover:shadow-xl uppercase tracking-wider"
        >
          Schedule Consultation
        </button>
      </div>

    </main>
  );
};

export default ModularKitchen;