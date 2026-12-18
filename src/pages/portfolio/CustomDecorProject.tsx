import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Loader2, UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api";

const CeilingDesignGallery = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [description, setDescription] = useState("");
  const [files, setFiles] = useState<File[]>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("contact", contact.trim());
      formData.append("description", description.trim());
      files.forEach((file) => formData.append("files", file));

      const res = await apiRequest<{ success: boolean; message: string }>(
        "/enquiries/custom-design",
        {
          method: "POST",
          body: formData,
        }
      );

      toast.success(res.message || "Design submitted successfully!");
      setSubmitted(true);
      setName("");
      setContact("");
      setDescription("");
      setFiles([]);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to submit design.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen container mx-auto px-4 py-12 sm:py-20">
      <button
        onClick={() => navigate("/")}
        className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </button>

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
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <input
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Phone or Email"
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <textarea
                rows={5}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your complete interior design (rooms, style, budget, references, etc.)"
                className="w-full border rounded-lg px-4 py-3 resize-none focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <div>
                <label className="flex items-center gap-2 mb-2 font-semibold text-sm text-gray-700">
                  <UploadCloud className="w-4 h-4 text-blue-600" />
                  Upload Images / Videos / PPT / Word / PDF (up to 5 files, 15MB each)
                </label>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*,video/mp4,video/webm,video/quicktime,.pdf,.doc,.docx,.ppt,.pptx"
                  onChange={(e) => setFiles(Array.from(e.target.files || []).slice(0, 5))}
                  className="w-full border rounded-lg px-4 py-3 bg-gray-50"
                />
                {files.length > 0 && (
                  <p className="mt-2 text-xs text-gray-600">
                    Selected: {files.map((f) => f.name).join(", ")}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 disabled:opacity-70 text-white font-extrabold py-4 rounded-full transition shadow-lg uppercase tracking-wide"
              >
                {submitting && <Loader2 className="w-5 h-5 mr-2 animate-spin" />}
                {submitting ? "Submitting..." : "Submit Design"}
              </button>
            </form>
          ) : (
            <div className="text-center py-10">
              <h3 className="text-2xl font-bold text-green-600 mb-2">
                Design Submitted Successfully ✅
              </h3>
              <p className="text-gray-600 mb-6">
                Our team will review your design and contact you shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-blue-600 font-semibold underline"
              >
                Submit another design
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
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
