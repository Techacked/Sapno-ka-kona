import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { apiRequest, resolveMediaUrl, type Project } from "@/lib/api";

export const Portfolio = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const {
    data: categoriesData,
    isError: categoriesError,
    refetch: refetchCategories,
  } = useQuery({
    queryKey: ["project-categories"],
    queryFn: () =>
      apiRequest<{ success: boolean; categories: string[] }>("/projects/categories"),
    staleTime: 60_000,
  });

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["projects", selectedCategory, searchQuery],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (selectedCategory !== "All") params.set("category", selectedCategory);
      if (searchQuery.trim()) params.set("search", searchQuery.trim());
      const qs = params.toString();
      const result = await apiRequest<{ success: boolean; projects: Project[] }>(
        `/projects${qs ? `?${qs}` : ""}`
      );
      if (!result?.success || !Array.isArray(result.projects)) {
        throw new Error("Projects could not be loaded.");
      }
      return result;
    },
    staleTime: 30_000,
  });

  const filterCategories = ["All", ...(categoriesData?.categories || [])];
  const projects = data?.projects || [];

  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Our Portfolio
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our collection of stunning interior design projects
          </p>
        </motion.div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap justify-center md:justify-start gap-2">
            {filterCategories.map((category) => (
              <Button
                key={category}
                size="sm"
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={
                  selectedCategory === category
                    ? "bg-primary text-foreground hover:bg-primary/90 shadow-soft"
                    : "border-primary/20 hover:bg-primary/10"
                }
              >
                {category}
              </Button>
            ))}
          </div>
          {categoriesError && (
            <p role="alert" className="text-sm text-destructive">
              Project categories could not be loaded.{" "}
              <button onClick={() => refetchCategories()} className="underline">
                Retry
              </button>
            </p>
          )}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              className="pl-9 bg-card border-primary/20"
            />
          </div>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, idx) => (
              <Skeleton key={idx} className="aspect-square rounded-2xl" />
            ))}
          </div>
        ) : isError ? (
          <div role="alert" className="text-center py-16 text-destructive">
            <p>{error instanceof Error ? error.message : "Projects could not be loaded."}</p>
            <Button variant="link" onClick={() => refetch()} className="mt-2">
              Retry
            </Button>
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <p className="text-lg">No projects matched your search.</p>
            <Button
              variant="link"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="mt-2"
            >
              Clear filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((item, index) => {
              const primaryImage =
                resolveMediaUrl(item.images?.find((img) => img.isPrimary)?.url) ||
                resolveMediaUrl(item.images?.[0]?.url) ||
                "/images/living-room.jpg";

              return (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  onClick={() => navigate(`/portfolio/${item.slug}`)}
                  className="group relative aspect-square overflow-hidden rounded-2xl cursor-pointer shadow-soft hover:shadow-elegant transition-smooth bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${primaryImage})`,
                  }}
                >
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/55 transition-smooth"></div>

                  {/* Text */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative z-10 text-center text-white p-6">
                      <h3 className="text-xl font-heading font-semibold mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-white/80">
                        {item.category}
                      </p>
                    </div>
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
