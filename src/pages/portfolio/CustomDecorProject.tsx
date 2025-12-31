import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CeilingDesignGallery = () => {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen container mx-auto px-4 py-12 sm:py-20">

      {/* ===== HERO SECTION ===== */}
      <header className="text-center mb-20 max-w-4xl mx-auto">
        <p className="text-sm font-semibold uppercase text-blue-600 tracking-widest mb-2">
          Architectural Artistry
        </p>
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Elegance Elevated: <span className="text-blue-600">Ceiling Designs</span>
        </h1>
        <p className="max-w-3xl mx-auto text-xl text-gray-600">
          The ceiling is the fifth wall—a fundamental design element that dictates
          the mood, acoustic quality, and overall luxury of your interior space.
        </p>
      </header>

      {/* ===== SEND YOUR INTERIOR DESIGN ===== */}
      <section className="max-w-3xl mx-auto mb-24">
        <div className="bg-white p-10 rounded-2xl shadow-2xl border border-gray-200">
          <h2 className="text-4xl font-bold text-center mb-2">
            Send Your Interior Design
          </h2>
          <p className="text-center text-gray-600 mb-10">
            Share your ideas, reference files, or your complete design vision.
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <input
                type="text"
                required
                placeholder="Your Name"
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />

              {/* Contact */}
              <input
                type="text"
                required
                placeholder="Phone or Email"
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />

              {/* Description */}
              <textarea
                rows={5}
                required
                placeholder="Describe your complete interior design (rooms, style, budget, references, etc.)"
                className="w-full border rounded-lg px-4 py-3 resize-none focus:ring-2 focus:ring-blue-500 outline-none"
              />

              {/* File Upload */}
              <div>
                <label className="block mb-2 font-semibold text-sm text-gray-700">
                  Upload Images / Videos / PPT / Word / PDF
                </label>
                <input
                  type="file"
                  multiple
                  className="w-full border rounded-lg px-4 py-3 bg-gray-50"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-4 rounded-full transition shadow-lg uppercase tracking-wide"
              >
                Submit Design
              </button>
            </form>
          ) : (
            <div className="text-center py-10">
              <h3 className="text-2xl font-bold text-green-600 mb-2">
                Design Submitted Successfully ✅
              </h3>
              <p className="text-gray-600">
                Our team will review your design and contact you shortly.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ===== CTA SECTION (UNCHANGED) ===== */}
      <div className="mt-20 text-center bg-gray-50 p-12 rounded-2xl shadow-2xl border border-gray-200">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Ready to Look Up to Your Dream Home?
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          Discuss how custom ceiling and lighting designs can dramatically change your space.
        </p>
        <button
          onClick={() => navigate("/booking")}
          className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-4 px-10 rounded-full transition-colors duration-300 shadow-lg hover:shadow-xl uppercase tracking-wider"
        >
          Book a Design Consultation
        </button>
      </div>

    </main>
  );
};

export default CeilingDesignGallery;
