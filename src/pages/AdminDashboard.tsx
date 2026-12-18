import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft,
  FolderKanban,
  CalendarCheck,
  MessageSquare,
  Star,
  Users,
  Briefcase,
  Plus,
  Trash2,
  Pencil,
  Check,
  X,
  Loader2,
  Paperclip,
  Upload,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import {
  apiRequest,
  resolveMediaUrl,
  type Consultation,
  type Enquiry,
  type Project,
  type Review,
  type Service,
  type User,
} from "@/lib/api";
import { SERVICE_ICON_NAMES } from "@/lib/icons";

const PROJECT_CATEGORIES = [
  "Residential",
  "Commercial",
  "Office",
  "Bedroom",
  "Kitchen",
  "Living Room",
  "Dining Room",
  "Decor",
  "Renovation",
  "Bathroom",
];

const CONSULTATION_STATUSES = [
  "pending",
  "confirmed",
  "in_progress",
  "completed",
  "cancelled",
] as const;

const ENQUIRY_STATUSES = ["new", "reviewed", "replied", "resolved", "archived"] as const;

interface DashboardStatsResponse {
  success: boolean;
  stats: {
    totalProjects: number;
    publishedProjects: number;
    totalServices: number;
    totalConsultations: number;
    pendingConsultations: number;
    confirmedConsultations: number;
    totalEnquiries: number;
    newEnquiries: number;
    totalReviews: number;
    pendingReviews: number;
    totalCustomers: number;
    bookingsByStatus: { _id: string; count: number }[];
  };
}

const emptyProjectForm = {
  title: "",
  category: "Residential",
  description: "",
  fullDetails: "",
  location: "",
  area: "",
  budget: "",
  style: "Modern",
  completionYear: String(new Date().getFullYear()),
  highlights: "",
  featured: false,
  showOnHome: false,
  status: "published" as "published" | "draft",
};

const emptyServiceForm = {
  title: "",
  icon: "Home",
  description: "",
  details: "",
  heroEyebrow: "Design Your Sanctuary",
  heroHeadline: "",
  heroHighlight: "",
  startingPrice: "",
  relatedCategory: "Residential",
  order: "0",
  isComingSoon: false,
  isActive: true,
};

const AdminDashboard = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Project modal state
  const [projectDialogOpen, setProjectDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [projectForm, setProjectForm] = useState(emptyProjectForm);
  const [projectFiles, setProjectFiles] = useState<File[]>([]);
  const [savingProject, setSavingProject] = useState(false);

  // Service modal state
  const [serviceDialogOpen, setServiceDialogOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [serviceForm, setServiceForm] = useState(emptyServiceForm);
  const [savingService, setSavingService] = useState(false);

  // Queries
  const { data: statsData } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: () => apiRequest<DashboardStatsResponse>("/admin/stats"),
  });
  const { data: projectsRes } = useQuery({
    queryKey: ["admin-projects"],
    queryFn: () => apiRequest<{ projects: Project[] }>("/projects?limit=100"),
  });
  const { data: servicesRes } = useQuery({
    queryKey: ["admin-services"],
    queryFn: () => apiRequest<{ services: Service[] }>("/services?all=true"),
  });
  const { data: consultationsRes } = useQuery({
    queryKey: ["admin-consultations"],
    queryFn: () => apiRequest<{ consultations: Consultation[] }>("/consultations"),
  });
  const { data: enquiriesRes } = useQuery({
    queryKey: ["admin-enquiries"],
    queryFn: () => apiRequest<{ enquiries: Enquiry[] }>("/enquiries"),
  });
  const { data: reviewsRes } = useQuery({
    queryKey: ["admin-reviews"],
    queryFn: () => apiRequest<{ reviews: Review[] }>("/reviews/admin/all"),
  });
  const { data: usersRes } = useQuery({
    queryKey: ["admin-users"],
    queryFn: () => apiRequest<{ users: User[] }>("/admin/users"),
  });

  const stats = statsData?.stats;
  const projects = projectsRes?.projects || [];
  const services = servicesRes?.services || [];
  const consultations = consultationsRes?.consultations || [];
  const enquiries = enquiriesRes?.enquiries || [];
  const reviews = reviewsRes?.reviews || [];
  const users = usersRes?.users || [];

  const chartData = (stats?.bookingsByStatus || []).map((item) => ({
    status: item._id.replace("_", " "),
    count: item.count,
  }));

  const refreshAll = () => {
    queryClient.invalidateQueries({ queryKey: ["admin-stats"] });
    queryClient.invalidateQueries({ queryKey: ["admin-projects"] });
    queryClient.invalidateQueries({ queryKey: ["admin-services"] });
    queryClient.invalidateQueries({ queryKey: ["admin-consultations"] });
    queryClient.invalidateQueries({ queryKey: ["admin-enquiries"] });
    queryClient.invalidateQueries({ queryKey: ["admin-reviews"] });
    queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    queryClient.invalidateQueries({ queryKey: ["projects"] });
    queryClient.invalidateQueries({ queryKey: ["services"] });
    queryClient.invalidateQueries({ queryKey: ["reviews"] });
  };

  // --- Project handlers ---
  const openNewProject = () => {
    setEditingProject(null);
    setProjectForm(emptyProjectForm);
    setProjectFiles([]);
    setProjectDialogOpen(true);
  };

  const openEditProject = (p: Project) => {
    setEditingProject(p);
    setProjectForm({
      title: p.title,
      category: p.category,
      description: p.description,
      fullDetails: p.fullDetails || "",
      location: p.location || "",
      area: p.area || "",
      budget: p.budget || "",
      style: p.style || "Modern",
      completionYear: String(p.completionYear || new Date().getFullYear()),
      highlights: (p.highlights || []).join(", "),
      featured: Boolean(p.featured),
      showOnHome: Boolean(p.showOnHome),
      status: p.status,
    });
    setProjectFiles([]);
    setProjectDialogOpen(true);
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProject(true);
    try {
      const fd = new FormData();
      Object.entries(projectForm).forEach(([k, v]) => fd.append(k, String(v)));
      projectFiles.forEach((file) => fd.append("images", file));

      if (editingProject) {
        await apiRequest(`/projects/${editingProject._id}`, {
          method: "PUT",
          body: fd,
        });
        toast.success("Project updated.");
      } else {
        await apiRequest("/projects", { method: "POST", body: fd });
        toast.success("Project created.");
      }
      setProjectDialogOpen(false);
      refreshAll();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save project.");
    } finally {
      setSavingProject(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm("Delete this project and its uploaded images?")) return;
    try {
      await apiRequest(`/projects/${id}`, { method: "DELETE" });
      toast.success("Project deleted.");
      refreshAll();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to delete project.");
    }
  };

  const handleRemoveProjectImage = async (projectId: string, imageId?: string) => {
    if (!imageId) return;
    try {
      const res = await apiRequest<{ project: Project }>(
        `/projects/${projectId}/images/${imageId}`,
        { method: "DELETE" }
      );
      setEditingProject(res.project);
      toast.success("Image removed.");
      refreshAll();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not remove image.");
    }
  };

  // --- Service handlers ---
  const openNewService = () => {
    setEditingService(null);
    setServiceForm(emptyServiceForm);
    setServiceDialogOpen(true);
  };

  const openEditService = (s: Service) => {
    setEditingService(s);
    setServiceForm({
      title: s.title,
      icon: s.icon || "Home",
      description: s.description,
      details: s.details || "",
      heroEyebrow: s.heroEyebrow || "",
      heroHeadline: s.heroHeadline || "",
      heroHighlight: s.heroHighlight || "",
      startingPrice: s.startingPrice || "",
      relatedCategory: s.relatedCategory || "",
      order: String(s.order || 0),
      isComingSoon: Boolean(s.isComingSoon),
      isActive: Boolean(s.isActive),
    });
    setServiceDialogOpen(true);
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingService(true);
    try {
      const payload = {
        ...serviceForm,
        order: Number(serviceForm.order) || 0,
      };
      if (editingService) {
        await apiRequest(`/services/${editingService._id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        toast.success("Service updated.");
      } else {
        await apiRequest("/services", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        toast.success("Service created.");
      }
      setServiceDialogOpen(false);
      refreshAll();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save service.");
    } finally {
      setSavingService(false);
    }
  };

  const handleDeleteService = async (id: string) => {
    if (!confirm("Delete this service?")) return;
    try {
      await apiRequest(`/services/${id}`, { method: "DELETE" });
      toast.success("Service deleted.");
      refreshAll();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to delete service.");
    }
  };

  // --- Booking status handler ---
  const handleBookingStatus = async (id: string, status: string, adminNotes?: string) => {
    try {
      await apiRequest(`/consultations/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status, ...(adminNotes !== undefined ? { adminNotes } : {}) }),
      });
      toast.success("Booking updated.");
      refreshAll();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed.");
    }
  };

  // --- Enquiry status handler ---
  const handleEnquiryStatus = async (id: string, status: string, adminReply?: string) => {
    try {
      await apiRequest(`/enquiries/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status, ...(adminReply !== undefined ? { adminReply } : {}) }),
      });
      toast.success("Enquiry updated.");
      refreshAll();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed.");
    }
  };

  // --- Review handlers ---
  const handleReviewUpdate = async (id: string, payload: { isApproved?: boolean; featured?: boolean }) => {
    try {
      await apiRequest(`/reviews/${id}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
      });
      toast.success("Review updated.");
      refreshAll();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed.");
    }
  };

  const handleDeleteReview = async (id: string) => {
    if (!confirm("Delete this review?")) return;
    try {
      await apiRequest(`/reviews/${id}`, { method: "DELETE" });
      toast.success("Review deleted.");
      refreshAll();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete failed.");
    }
  };

  // --- User active toggle ---
  const handleToggleUser = async (u: User) => {
    try {
      await apiRequest(`/admin/users/${u._id}`, {
        method: "PATCH",
        body: JSON.stringify({ isActive: !u.isActive }),
      });
      toast.success(`User ${!u.isActive ? "activated" : "deactivated"}.`);
      refreshAll();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not update user.");
    }
  };

  return (
    <main className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <button
              onClick={() => navigate("/")}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Website
            </button>
            <h1 className="text-3xl md:text-4xl font-heading font-bold">
              Admin Dashboard
            </h1>
            <p className="text-muted-foreground">
              Manage Sapnon Ka Kona portfolio, services, bookings, enquiries, reviews, and customers.
            </p>
          </div>
          <Button variant="outline" onClick={refreshAll} className="border-primary/30">
            Refresh Data
          </Button>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {[
            { label: "Projects", value: stats?.totalProjects ?? 0, icon: FolderKanban },
            { label: "Services", value: stats?.totalServices ?? 0, icon: Briefcase },
            { label: "Bookings", value: stats?.totalConsultations ?? 0, sub: `${stats?.pendingConsultations ?? 0} pending`, icon: CalendarCheck },
            { label: "Enquiries", value: stats?.totalEnquiries ?? 0, sub: `${stats?.newEnquiries ?? 0} new`, icon: MessageSquare },
            { label: "Reviews", value: stats?.totalReviews ?? 0, sub: `${stats?.pendingReviews ?? 0} pending`, icon: Star },
            { label: "Customers", value: stats?.totalCustomers ?? 0, icon: Users },
          ].map((stat) => (
            <Card key={stat.label} className="p-4 bg-card border-primary/20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-muted-foreground">{stat.label}</span>
                <stat.icon className="w-4 h-4 text-primary" />
              </div>
              <p className="text-2xl font-heading font-bold">{stat.value}</p>
              {stat.sub && <p className="text-xs text-muted-foreground">{stat.sub}</p>}
            </Card>
          ))}
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="bg-card border border-primary/20 mb-6 flex-wrap h-auto">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="projects">Projects ({projects.length})</TabsTrigger>
            <TabsTrigger value="services">Services ({services.length})</TabsTrigger>
            <TabsTrigger value="bookings">Bookings ({consultations.length})</TabsTrigger>
            <TabsTrigger value="enquiries">Enquiries ({enquiries.length})</TabsTrigger>
            <TabsTrigger value="reviews">Reviews ({reviews.length})</TabsTrigger>
            <TabsTrigger value="users">Customers ({users.length})</TabsTrigger>
          </TabsList>

          {/* OVERVIEW */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6 bg-card border-primary/20">
                <h3 className="font-heading text-xl font-semibold mb-4">
                  Bookings by Status
                </h3>
                {chartData.length > 0 ? (
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                        <XAxis dataKey="status" />
                        <YAxis allowDecimals={false} />
                        <Tooltip />
                        <Bar dataKey="count" fill="hsl(218, 100%, 80%)" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground py-16 text-center">
                    No consultation bookings recorded yet.
                  </p>
                )}
              </Card>

              <Card className="p-6 bg-card border-primary/20">
                <h3 className="font-heading text-xl font-semibold mb-4">
                  Recent Bookings
                </h3>
                <div className="space-y-3">
                  {consultations.slice(0, 5).map((b) => (
                    <div
                      key={b._id}
                      className="flex items-center justify-between p-3 rounded-xl bg-background border border-primary/10"
                    >
                      <div>
                        <p className="font-medium text-sm">{b.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {b.preferredDate} · {b.preferredTime}
                        </p>
                      </div>
                      <Badge variant="outline" className="capitalize">
                        {b.status.replace("_", " ")}
                      </Badge>
                    </div>
                  ))}
                  {consultations.length === 0 && (
                    <p className="text-sm text-muted-foreground py-10 text-center">
                      Bookings will appear here as customers submit them.
                    </p>
                  )}
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* PROJECTS */}
          <TabsContent value="projects" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="font-heading text-2xl font-semibold">Portfolio Projects</h2>
              <Button onClick={openNewProject} className="bg-primary text-foreground gap-2">
                <Plus className="w-4 h-4" />
                Add Project
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.map((p) => (
                <Card key={p._id} className="overflow-hidden bg-card border-primary/20">
                  <div className="h-44 bg-muted overflow-hidden relative">
                    <img
                      src={resolveMediaUrl(p.images?.[0]?.url) || "/images/living-room.jpg"}
                      alt={p.title}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-2 right-2 bg-background/90 text-foreground">
                      {p.category}
                    </Badge>
                  </div>
                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold truncate">{p.title}</h3>
                      <Badge variant={p.status === "published" ? "default" : "secondary"}>
                        {p.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">{p.description}</p>
                    <div className="text-xs text-muted-foreground">
                      {p.images?.length || 0} image(s)
                    </div>
                    <div className="flex gap-2 pt-2">
                      <Button size="sm" variant="outline" onClick={() => openEditProject(p)}>
                        <Pencil className="w-3.5 h-3.5 mr-1" /> Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDeleteProject(p._id)}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* SERVICES */}
          <TabsContent value="services" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="font-heading text-2xl font-semibold">Design Services</h2>
              <Button onClick={openNewService} className="bg-primary text-foreground gap-2">
                <Plus className="w-4 h-4" />
                Add Service
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((s) => (
                <Card key={s._id} className="p-5 bg-card border-primary/20 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading text-lg font-semibold">{s.title}</h3>
                    <Badge variant={s.isActive ? "default" : "secondary"}>
                      {s.isActive ? "Active" : "Hidden"}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">{s.description}</p>
                  {s.startingPrice && (
                    <p className="text-xs font-medium">Price: {s.startingPrice}</p>
                  )}
                  <div className="flex gap-2 pt-1">
                    <Button size="sm" variant="outline" onClick={() => openEditService(s)}>
                      <Pencil className="w-3.5 h-3.5 mr-1" /> Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDeleteService(s._id)}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* CONSULTATION BOOKINGS */}
          <TabsContent value="bookings" className="space-y-4">
            <h2 className="font-heading text-2xl font-semibold">Consultation Bookings</h2>
            {consultations.length === 0 ? (
              <Card className="p-10 text-center text-muted-foreground bg-card">
                No bookings yet.
              </Card>
            ) : (
              consultations.map((b) => (
                <Card key={b._id} className="p-5 bg-card border-primary/20">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <h3 className="font-semibold text-lg">
                        {b.name}{" "}
                        <span className="text-sm font-normal text-muted-foreground">
                          ({b.email} · {b.phone})
                        </span>
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Date: <strong>{b.preferredDate}</strong> at <strong>{b.preferredTime}</strong>
                        {b.propertyType ? ` · ${b.propertyType}` : ""}
                        {b.propertySize ? ` · ${b.propertySize}` : ""}
                        {b.location ? ` · ${b.location}` : ""}
                        {b.designStyle ? ` · ${b.designStyle}` : ""}
                        {b.budgetRange ? ` · ${b.budgetRange}` : ""}
                      </p>
                      {b.message && <p className="text-sm">{b.message}</p>}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Select
                        value={b.status}
                        onValueChange={(val) => handleBookingStatus(b._id, val)}
                      >
                        <SelectTrigger className="w-36 bg-background">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {CONSULTATION_STATUSES.map((st) => (
                            <SelectItem key={st} value={st} className="capitalize">
                              {st.replace("_", " ")}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Button
                        size="icon"
                        variant="destructive"
                        onClick={async () => {
                          if (!confirm("Delete this booking?")) return;
                          await apiRequest(`/consultations/${b._id}`, { method: "DELETE" });
                          toast.success("Booking deleted.");
                          refreshAll();
                        }}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </TabsContent>

          {/* ENQUIRIES & CUSTOM DESIGNS */}
          <TabsContent value="enquiries" className="space-y-4">
            <h2 className="font-heading text-2xl font-semibold">
              Enquiries & Custom Design Submissions
            </h2>
            {enquiries.length === 0 ? (
              <Card className="p-10 text-center text-muted-foreground bg-card">
                No enquiries yet.
              </Card>
            ) : (
              enquiries.map((e) => (
                <Card key={e._id} className="p-5 bg-card border-primary/20">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="capitalize">
                          {e.type.replace("_", " ")}
                        </Badge>
                        <span className="font-semibold">{e.name || "Visitor"}</span>
                        <span className="text-xs text-muted-foreground">
                          {e.email || e.contact || e.phone}
                        </span>
                      </div>
                      {e.message && <p className="text-sm">{e.message}</p>}
                      {e.attachments && e.attachments.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {e.attachments.map((att, idx) => (
                            <a
                              key={att._id || idx}
                              href={resolveMediaUrl(att.url)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full bg-background border border-primary/30 hover:bg-primary/10"
                            >
                              <Paperclip className="w-3 h-3" />
                              {att.originalName || `File ${idx + 1}`}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Select
                        value={e.status}
                        onValueChange={(val) => handleEnquiryStatus(e._id, val)}
                      >
                        <SelectTrigger className="w-32 bg-background">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {ENQUIRY_STATUSES.map((st) => (
                            <SelectItem key={st} value={st} className="capitalize">
                              {st}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Button
                        size="icon"
                        variant="destructive"
                        onClick={async () => {
                          if (!confirm("Delete this enquiry?")) return;
                          await apiRequest(`/enquiries/${e._id}`, { method: "DELETE" });
                          toast.success("Enquiry deleted.");
                          refreshAll();
                        }}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </TabsContent>

          {/* REVIEWS */}
          <TabsContent value="reviews" className="space-y-4">
            <h2 className="font-heading text-2xl font-semibold">
              Testimonials & Review Moderation
            </h2>
            {reviews.map((r) => (
              <Card key={r._id} className="p-5 bg-card border-primary/20">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{r.name}</span>
                      <span className="text-xs text-muted-foreground">{r.location}</span>
                      <span className="flex items-center text-xs">
                        {Array.from({ length: r.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-primary text-primary" />
                        ))}
                      </span>
                      <Badge className={r.isApproved ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}>
                        {r.isApproved ? "Approved" : "Pending"}
                      </Badge>
                    </div>
                    <p className="text-sm italic text-foreground/80">"{r.text}"</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      size="sm"
                      variant={r.isApproved ? "outline" : "default"}
                      className={!r.isApproved ? "bg-primary text-foreground" : ""}
                      onClick={() => handleReviewUpdate(r._id, { isApproved: !r.isApproved })}
                    >
                      {r.isApproved ? (
                        <>
                          <X className="w-3.5 h-3.5 mr-1" /> Unpublish
                        </>
                      ) : (
                        <>
                          <Check className="w-3.5 h-3.5 mr-1" /> Approve
                        </>
                      )}
                    </Button>
                    <Button
                      size="icon"
                      variant="destructive"
                      onClick={() => handleDeleteReview(r._id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>

          {/* USERS / CUSTOMERS */}
          <TabsContent value="users" className="space-y-4">
            <h2 className="font-heading text-2xl font-semibold">Registered Users</h2>
            <Card className="overflow-x-auto bg-card border-primary/20">
              <table className="w-full text-sm">
                <thead className="border-b border-primary/20 text-left">
                  <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Phone</th>
                    <th className="p-4">Role</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id} className="border-b border-primary/10 last:border-0">
                      <td className="p-4 font-medium">{u.name}</td>
                      <td className="p-4 text-muted-foreground">{u.email}</td>
                      <td className="p-4 text-muted-foreground">{u.phone || "—"}</td>
                      <td className="p-4">
                        <Badge variant={u.role === "admin" ? "default" : "outline"} className="capitalize">
                          {u.role}
                        </Badge>
                      </td>
                      <td className="p-4">
                        <Badge className={u.isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                          {u.isActive ? "Active" : "Disabled"}
                        </Badge>
                      </td>
                      <td className="p-4">
                        <Button size="sm" variant="outline" onClick={() => handleToggleUser(u)}>
                          {u.isActive ? "Deactivate" : "Activate"}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </TabsContent>
        </Tabs>

        {/* PROJECT CREATE / EDIT DIALOG */}
        <Dialog open={projectDialogOpen} onOpenChange={setProjectDialogOpen}>
          <DialogContent className="bg-card max-w-2xl max-h-[90vh] overflow-y-auto border-primary/20">
            <DialogHeader>
              <DialogTitle className="font-heading text-2xl">
                {editingProject ? "Edit Project" : "Add New Portfolio Project"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSaveProject} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Project Title *</Label>
                  <Input
                    required
                    value={projectForm.title}
                    onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                    className="bg-input mt-1"
                  />
                </div>
                <div>
                  <Label>Category *</Label>
                  <Select
                    value={projectForm.category}
                    onValueChange={(v) => setProjectForm({ ...projectForm, category: v })}
                  >
                    <SelectTrigger className="bg-input mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {PROJECT_CATEGORIES.map((c) => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>Short Description *</Label>
                <Textarea
                  required
                  value={projectForm.description}
                  onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                  className="bg-input mt-1"
                />
              </div>
              <div>
                <Label>Full Details</Label>
                <Textarea
                  value={projectForm.fullDetails}
                  onChange={(e) => setProjectForm({ ...projectForm, fullDetails: e.target.value })}
                  className="bg-input mt-1"
                />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div>
                  <Label>Location</Label>
                  <Input
                    value={projectForm.location}
                    onChange={(e) => setProjectForm({ ...projectForm, location: e.target.value })}
                    className="bg-input mt-1"
                  />
                </div>
                <div>
                  <Label>Area</Label>
                  <Input
                    value={projectForm.area}
                    onChange={(e) => setProjectForm({ ...projectForm, area: e.target.value })}
                    className="bg-input mt-1"
                    placeholder="450 sq. ft."
                  />
                </div>
                <div>
                  <Label>Budget</Label>
                  <Input
                    value={projectForm.budget}
                    onChange={(e) => setProjectForm({ ...projectForm, budget: e.target.value })}
                    className="bg-input mt-1"
                    placeholder="₹5 Lakh"
                  />
                </div>
                <div>
                  <Label>Style</Label>
                  <Input
                    value={projectForm.style}
                    onChange={(e) => setProjectForm({ ...projectForm, style: e.target.value })}
                    className="bg-input mt-1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Highlights (comma separated)</Label>
                  <Input
                    value={projectForm.highlights}
                    onChange={(e) => setProjectForm({ ...projectForm, highlights: e.target.value })}
                    className="bg-input mt-1"
                    placeholder="Custom lighting, Marble console"
                  />
                </div>
                <div>
                  <Label>Status</Label>
                  <Select
                    value={projectForm.status}
                    onValueChange={(v) =>
                      setProjectForm({ ...projectForm, status: v as "published" | "draft" })
                    }
                  >
                    <SelectTrigger className="bg-input mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="published">Published</SelectItem>
                      <SelectItem value="draft">Draft</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Existing images (when editing) */}
              {editingProject && editingProject.images?.length > 0 && (
                <div>
                  <Label>Existing Images</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {editingProject.images.map((img) => (
                      <div key={img._id || img.url} className="relative w-20 h-20 rounded-lg overflow-hidden border">
                        <img
                          src={resolveMediaUrl(img.url)}
                          alt={img.caption || "Project"}
                          className="w-full h-full object-cover"
                        />
                        {img._id && (
                          <button
                            type="button"
                            onClick={() => handleRemoveProjectImage(editingProject._id, img._id)}
                            className="absolute top-0.5 right-0.5 bg-red-600 text-white rounded-full p-0.5"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <Label className="flex items-center gap-2">
                  <Upload className="w-4 h-4" /> Upload Images (JPG, PNG, WEBP)
                </Label>
                <Input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(e) => setProjectFiles(Array.from(e.target.files || []))}
                  className="bg-input mt-1"
                />
                {projectFiles.length > 0 && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {projectFiles.length} file(s) ready to upload
                  </p>
                )}
              </div>

              <div className="flex gap-6 text-sm">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={projectForm.featured}
                    onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })}
                  />
                  Featured
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={projectForm.showOnHome}
                    onChange={(e) => setProjectForm({ ...projectForm, showOnHome: e.target.checked })}
                  />
                  Prioritize on Home
                </label>
              </div>

              <Button type="submit" disabled={savingProject} className="w-full bg-primary text-foreground">
                {savingProject && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {editingProject ? "Update Project" : "Create Project"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>

        {/* SERVICE CREATE / EDIT DIALOG */}
        <Dialog open={serviceDialogOpen} onOpenChange={setServiceDialogOpen}>
          <DialogContent className="bg-card max-w-xl max-h-[90vh] overflow-y-auto border-primary/20">
            <DialogHeader>
              <DialogTitle className="font-heading text-2xl">
                {editingService ? "Edit Service" : "Add New Service"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSaveService} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Service Title *</Label>
                  <Input
                    required
                    value={serviceForm.title}
                    onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                    className="bg-input mt-1"
                  />
                </div>
                <div>
                  <Label>Icon</Label>
                  <Select
                    value={serviceForm.icon}
                    onValueChange={(v) => setServiceForm({ ...serviceForm, icon: v })}
                  >
                    <SelectTrigger className="bg-input mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {SERVICE_ICON_NAMES.map((name) => (
                        <SelectItem key={name} value={name}>{name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label>Short Description *</Label>
                <Textarea
                  required
                  value={serviceForm.description}
                  onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                  className="bg-input mt-1"
                />
              </div>
              <div>
                <Label>Detailed Description</Label>
                <Textarea
                  value={serviceForm.details}
                  onChange={(e) => setServiceForm({ ...serviceForm, details: e.target.value })}
                  className="bg-input mt-1"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Starting Price</Label>
                  <Input
                    value={serviceForm.startingPrice}
                    onChange={(e) => setServiceForm({ ...serviceForm, startingPrice: e.target.value })}
                    className="bg-input mt-1"
                    placeholder="₹1,500 / sq. ft."
                  />
                </div>
                <div>
                  <Label>Related Portfolio Category</Label>
                  <Select
                    value={serviceForm.relatedCategory}
                    onValueChange={(v) => setServiceForm({ ...serviceForm, relatedCategory: v })}
                  >
                    <SelectTrigger className="bg-input mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {PROJECT_CATEGORIES.map((c) => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex gap-6 text-sm">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={serviceForm.isActive}
                    onChange={(e) => setServiceForm({ ...serviceForm, isActive: e.target.checked })}
                  />
                  Active
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={serviceForm.isComingSoon}
                    onChange={(e) => setServiceForm({ ...serviceForm, isComingSoon: e.target.checked })}
                  />
                  Coming Soon
                </label>
              </div>
              <Button type="submit" disabled={savingService} className="w-full bg-primary text-foreground">
                {savingService && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {editingService ? "Update Service" : "Create Service"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </main>
  );
};

export default AdminDashboard;
