import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { apiRequest, type Service } from "@/lib/api";
import { getServiceIcon } from "@/lib/icons";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

export const Services = () => {
  const navigate = useNavigate();

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["services"],
    queryFn: async () => {
      const result = await apiRequest<{ success: boolean; services: Service[] }>("/services");
      if (!result?.success || !Array.isArray(result.services)) {
        throw new Error("Services could not be loaded.");
      }
      return result;
    },
    staleTime: 60_000,
  });

  const services = data?.services || [];

  return (
    <section id="services" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive interior design solutions tailored to your unique needs
          </p>
        </motion.div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, idx) => (
              <div key={idx} className="bg-background rounded-2xl p-8 border border-primary/10">
                <Skeleton className="w-16 h-16 rounded-2xl mb-6" />
                <Skeleton className="h-7 w-2/3 mb-3" />
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            ))}
          </div>
        ) : isError ? (
          <div role="alert" className="text-center py-16 text-destructive">
            <p>{error instanceof Error ? error.message : "Services could not be loaded."}</p>
            <Button variant="link" onClick={() => refetch()} className="mt-2">
              Retry
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const Icon = getServiceIcon(service.icon);
              return (
                <motion.div
                  key={service._id || service.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => navigate(`/services/${service.slug}`)}
                  className="group cursor-pointer bg-background rounded-2xl p-8 shadow-soft hover:shadow-elegant hover:bg-secondary/10 transition-smooth border border-primary/10"
                >
                  <div className="mb-6 w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-bounce">
                    <Icon className="w-8 h-8 text-foreground" />
                  </div>
                  <h3 className="text-2xl font-heading font-semibold mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {service.description}
                  </p>
                  <div className="mt-4 text-primary font-medium group-hover:translate-x-2 transition-smooth inline-block">
                    {service.isComingSoon ? "Preview →" : "Learn more →"}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
