import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiRequest, resolveMediaUrl, type Project, type Service } from "@/lib/api";

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  const { data: serviceRes, isLoading, isError } = useQuery({
    queryKey: ["service", slug],
    queryFn: () =>
      apiRequest<{ success: boolean; service: Service }>(`/services/${slug}`),
    enabled: Boolean(slug),
  });

  const relatedCategory = serviceRes?.service?.relatedCategory;

  const { data: projectsRes } = useQuery({
    queryKey: ["service-projects", relatedCategory],
    queryFn: () =>
      apiRequest<{ success: boolean; projects: Project[] }>(
        relatedCategory
          ? `/projects?category=${encodeURIComponent(relatedCategory)}&limit=6`
          : `/projects?limit=6`
      ),
    enabled: Boolean(serviceRes?.service),
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isError || !serviceRes?.service) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center container mx-auto px-4 text-center">
        <h1 className="text-4xl font-heading font-bold mb-4">Service Not Found</h1>
        <p className="text-muted-foreground mb-6">
          This service could not be found.
        </p>
        <Button onClick={() => navigate("/")} className="bg-primary text-foreground">
          Return to Home
        </Button>
      </main>
    );
  }

  const service = serviceRes.service;
  const relatedProjects = projectsRes?.projects || [];

  return (
    <main className="min-h-screen container mx-auto px-4 py-12 md:py-20">
      <button
        onClick={() => navigate("/")}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-smooth"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </button>

      {/* Hero Heading */}
      <div className="text-center mb-16 max-w-4xl mx-auto">
        <p className="text-sm font-semibold uppercase text-blue-600 tracking-widest mb-2">
          {service.heroEyebrow || "Design Your Sanctuary"}
        </p>
        <h1 className="text-5xl md:text-6xl font-heading font-extrabold text-gray-900 mb-4">
          {service.heroHeadline || service.title}{" "}
          {service.heroHighlight && (
            <span className="text-blue-600">{service.heroHighlight}</span>
          )}
        </h1>
        <p className="max-w-3xl mx-auto text-xl text-gray-600 mb-6">
          {service.details || service.description}
        </p>
        {service.startingPrice && (
          <span className="inline-block bg-card border border-primary/30 text-foreground px-5 py-2 rounded-full text-sm font-semibold">
            Starting from: {service.startingPrice}
          </span>
        )}
      </div>

      {/* Features */}
      {service.features && service.features.length > 0 && (
        <section className="mb-16 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-card p-8 rounded-2xl border border-primary/20 shadow-soft">
            {service.features.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <span className="font-medium text-foreground">{feature}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Portfolio Projects */}
      {!service.isComingSoon && relatedProjects.length > 0 && (
        <section className="mt-12">
          <h2 className="text-3xl font-heading font-semibold mb-8 border-b pb-2">
            Recent Design Portfolio
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedProjects.map((project) => {
              const imgUrl =
                resolveMediaUrl(project.images?.[0]?.url) || "/images/living-room.jpg";
              return (
                <div
                  key={project._id}
                  onClick={() => navigate(`/portfolio/${project.slug}`)}
                  className="group cursor-pointer relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 bg-white border border-gray-100"
                >
                  <img
                    src={imgUrl}
                    alt={project.title}
                    className="w-full h-72 object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="p-5">
                    <p className="text-xs font-medium uppercase tracking-wider text-blue-600 mb-1">
                      {project.category}
                    </p>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-500 line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 4-Step Process */}
      {service.processSteps && service.processSteps.length > 0 && (
        <section className="mt-20">
          <h2 className="text-3xl font-heading font-semibold text-center mb-12">
            Our Simple {service.processSteps.length}-Step Design Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {service.processSteps.map((step) => (
              <div
                key={step.step}
                className="p-8 bg-white border border-blue-100 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 text-center"
              >
                <div className="text-4xl mb-4">{step.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600">{step.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <div className="mt-20 text-center bg-gray-50 p-12 rounded-2xl shadow-2xl border border-gray-200">
        <h2 className="text-4xl font-heading font-bold text-gray-900 mb-4">
          {service.isComingSoon
            ? "Get Early Access to 360° Previews"
            : `Ready for a ${service.title} Transformation?`}
        </h2>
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

export default ServiceDetail;
