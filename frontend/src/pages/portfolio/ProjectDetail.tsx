import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, CheckCircle2, MapPin, Maximize2, Palette, Calendar, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { apiRequest, resolveMediaUrl, type Project } from "@/lib/api";

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["project", slug],
    queryFn: () =>
      apiRequest<{ success: boolean; project: Project }>(`/projects/${slug}`),
    enabled: Boolean(slug),
  });

  useEffect(() => {
    setActiveImageIdx(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isError || !data?.project) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center container mx-auto px-4 text-center">
        <h1 className="text-4xl font-heading font-bold mb-4">Project Not Found</h1>
        <p className="text-muted-foreground mb-6">
          This portfolio project could not be found or has been moved.
        </p>
        <Button onClick={() => navigate("/")} className="bg-primary text-foreground">
          Return to Home
        </Button>
      </main>
    );
  }

  const project = data.project;
  const images =
    project.images?.length > 0
      ? project.images
      : [{ url: "/images/living-room.jpg", caption: project.title }];
  const currentImg = images[activeImageIdx] || images[0];

  return (
    <main className="min-h-screen bg-background py-12 md:py-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-smooth"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Gallery */}
          <div className="space-y-4">
            <div className="overflow-hidden rounded-2xl shadow-elegant border border-primary/20 bg-card aspect-[4/3]">
              <img
                src={resolveMediaUrl(currentImg.url)}
                alt={currentImg.caption || project.title}
                className="w-full h-full object-cover"
              />
            </div>

            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {images.map((img, idx) => (
                  <button
                    key={img._id || idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`overflow-hidden rounded-xl border-2 aspect-square transition-smooth ${
                      idx === activeImageIdx
                        ? "border-primary shadow-soft"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={resolveMediaUrl(img.url)}
                      alt={img.caption || `${project.title} ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <Badge className="bg-primary/30 text-foreground hover:bg-primary/40 mb-3">
                {project.category}
              </Badge>
              <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
                {project.title}
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {project.description}
              </p>
            </div>

            {project.fullDetails && (
              <p className="text-foreground/80 leading-relaxed">
                {project.fullDetails}
              </p>
            )}

            <div className="grid grid-cols-2 gap-4 bg-card p-6 rounded-2xl border border-primary/20">
              {project.location && (
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground">Location</p>
                    <p className="font-medium">{project.location}</p>
                  </div>
                </div>
              )}
              {project.area && (
                <div className="flex items-start gap-3">
                  <Maximize2 className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground">Area</p>
                    <p className="font-medium">{project.area}</p>
                  </div>
                </div>
              )}
              {project.style && (
                <div className="flex items-start gap-3">
                  <Palette className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground">Style</p>
                    <p className="font-medium">{project.style}</p>
                  </div>
                </div>
              )}
              {project.completionYear && (
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground">Completed</p>
                    <p className="font-medium">{project.completionYear}</p>
                  </div>
                </div>
              )}
            </div>

            {project.highlights && project.highlights.length > 0 && (
              <div>
                <h2 className="text-xl font-heading font-semibold mb-3">
                  Design Highlights
                </h2>
                <ul className="space-y-2">
                  {project.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-foreground/90">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-4 flex flex-wrap gap-3">
              <Button
                size="lg"
                onClick={() => navigate("/booking")}
                className="bg-primary hover:bg-primary/90 text-foreground shadow-elegant px-8"
              >
                Book Similar Design
              </Button>
              {project.budget && (
                <div className="inline-flex items-center px-4 py-2 rounded-xl bg-secondary/20 border border-secondary/30 text-sm font-medium">
                  Approx. Budget: {project.budget}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProjectDetail;
