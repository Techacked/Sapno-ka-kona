import { Zap, Calendar, MoveRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HomeInteriors = () => {
  const navigate = useNavigate();
  // --- UPDATED Placeholder data for the interior design images (Now includes gallery and video URL) ---
  const interiorImages = [
    { id: 1, alt: 'Scandinavian Master Bedroom', category: 'Bedroom', description: 'Minimalist design focused on natural light and warmth.', gallery: ['/images/bedroom-cozy.jpg', 'https://placehold.co/400x320/8b5cf6/ffffff?text=Image+2', 'https://placehold.co/400x320/a78bfa/ffffff?text=Image+3'], videoUrl: 'https://youtu.be/video_bed' },
    { id: 2, alt: 'Industrial Style Dining Area', category: 'Dining Room', description: 'Exposed materials and clean lines for urban dining.', gallery: ['/images/dining-minimal.jpg', 'https://placehold.co/400x320/34d399/ffffff?text=Image+2', 'https://placehold.co/400x320/10b981/ffffff?text=Image+3'], videoUrl: 'https://youtu.be/video_dining' },
    { id: 3, alt: 'Modern Farmhouse Renovation', category: 'Home Makeovers', description: 'Complete transformation creating a cozy, stylish home.', gallery: ['/images/home-makeover-after.jpg', 'https://placehold.co/400x320/fb923c/ffffff?text=Image+2', 'https://placehold.co/400x320/f97316/ffffff?text=Image+3'], videoUrl: 'https://youtu.be/video_farm' },
    { id: 4, alt: 'Sleek Black Kitchen Design', category: 'Kitchens', description: 'Matte black finishes and smart storage solutions.', gallery: ['/images/kitchen-sleek.jpg', 'https://placehold.co/400x320/94a3b8/ffffff?text=Image+2', 'https://placehold.co/400x320/64748b/ffffff?text=Image+3'], videoUrl: 'https://youtu.be/video_kit' },
    { id: 5, alt: 'Luxury Spa-Like Hotel-Room', category: 'HOTEL-ROOM', description: 'Rain showers, marble tiles, and ambient lighting.', gallery: ['/images/bathroom-spa.jpg', '/images/bathroom-spa2.jpg', '/images/bathroom-spa3.jpg'], videoUrl: 'https://youtu.be/video_bath' },
    { id: 6, alt: 'Coastal Living Space', category: 'Living Room', description: 'Airy design with ocean-inspired textures and colors.', gallery: ['/images/living-room-alt.jpg', 'https://placehold.co/400x320/38bdf8/ffffff?text=Image+2', 'https://placehold.co/400x320/0ea5e9/ffffff?text=Image+3'], videoUrl: 'https://youtu.be/video_coastal' },
  ];
  
  // --- NEW data for the Service/Process cards ---
  const serviceSteps = [
    { id: 1, icon: '🎨', title: 'Conceptual Design', text: 'We start with mood boards and 3D renderings to visualize your dream space.' },
    { id: 2, icon: '📐', title: 'Space Planning', text: 'Expert layout design to ensure maximum functionality and flow.' },
    { id: 3, icon: '🛋️', title: 'Material Selection', text: 'Curating the perfect palette of furniture, fabrics, and finishes.' },
    { id: 4, icon: '🛠️', title: 'Execution & Installation', text: 'Professional management of construction and final staging.' },
  ];

  // Utility to handle image loading errors gracefully
  const handleImageError = (e) => { 
    e.target.onerror = null; 
    e.target.src = 'https://placehold.co/600x400/edf2f7/3b82f6?text=Image+Placeholder';
  };

  return (
    <main className="min-h-screen container mx-auto px-4 py-20">
      {/* --- REFINED Hero Heading UI --- */}
      <div className="text-center mb-16">
        <p className="text-sm font-semibold uppercase text-blue-600 tracking-widest mb-2">Design Your Sanctuary</p>
        <h1 className="text-5xl md:text-6xl font-heading font-extrabold text-gray-900 mb-4">
          Transforming Houses <span className="text-blue-600">into Homes</span>
        </h1>
        <p className="max-w-3xl mx-auto text-xl text-gray-600">
          Our dedicated interior services focus on creating spaces that reflect your personality while ensuring maximum comfort, aesthetics, and lasting functionality.
        </p>
      </div>

      {/* --- Image Gallery Section (Recent Design Portfolio) --- */}
      <section className="mt-12 pt-12"> 
        <h2 className="text-3xl font-heading font-semibold mb-8 border-b pb-2">Recent Design Portfolio</h2>
        
        {/* Grid Container for the Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {interiorImages.map((image) => (
            <div 
              key={image.id} 
              className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 bg-white border border-gray-100 cursor-pointer"
            >
              
              {/* --- START Multi-Media/Photo/Video DIV --- */}
              <div className="relative w-full h-80 overflow-hidden">
                {/* Main Image (First in Gallery) */}
                <img 
                  src={image.gallery[0]} 
                  alt={image.alt} 
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  onError={handleImageError}
                />
                {/* Hover Image (Second in Gallery) - fades in on hover */}
                <img
                  src={image.gallery[1] ?? image.gallery[0]}
                  alt={image.alt + ' (alternate view)'}
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 opacity-0 group-hover:opacity-100 pointer-events-none"
                  loading="lazy"
                  onError={handleImageError}
                />
                
                
       
                {/* Gallery Count/Indicator (Shows Multiple Photos are Available) */}
                <div className="absolute top-3 right-3 flex items-center space-x-1 p-1 px-3 bg-black/60 text-white text-xs font-semibold rounded-full">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5.36-5.36a3.29 3.29 0 0 0-4.68 0L3 21"/></svg>
                    <span>{image.gallery.length} Photos</span>
                </div>
              </div>
              {/* --- END Multi-Media/Photo/Video DIV --- */}
              
              {/* Image Info/Details Box */}
              <div className="p-6"> 
                <p className="text-xs font-medium uppercase tracking-wider text-blue-600 mb-1">{image.category}</p>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{image.alt}</h3>
                <p className="text-sm text-gray-500 mb-4">{image.description}</p>
                
                {/* View Project Option */}
                <button className="flex items-center text-base font-semibold text-blue-600 hover:text-blue-700 transition-colors mt-2">
                  View Project Details 
                  <MoveRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* --- The Design Process Section --- */}
      <section className="mt-20">
        <h2 className="text-3xl font-heading font-semibold text-center mb-12">Our Simple 4-Step Design Process</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {serviceSteps.map((step) => (
            <div 
              key={step.id} 
              className="p-10 bg-white border border-blue-100 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 text-center"
            >
              <div className="text-4xl mb-4">{step.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600">{step.text}</p>
              <p className="text-6xl font-extrabold text-blue-100 mt-4 opacity-5">{step.id}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- Call to Action (CTA) Section --- */}
      <div className="mt-20 text-center bg-gray-50 p-12 rounded-2xl shadow-2xl border border-gray-200">
        <h2 className="text-4xl font-heading font-bold text-gray-900 mb-4">Ready for a Home Transformation?</h2>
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

export default HomeInteriors;
