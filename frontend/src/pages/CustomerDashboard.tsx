import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft,
  CalendarCheck,
  MessageSquare,
  Star,
  User as UserIcon,
  Loader2,
  Paperclip,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import {
  apiRequest,
  resolveMediaUrl,
  type Consultation,
  type Enquiry,
  type Review,
} from "@/lib/api";

const STATUS_STYLE: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800 border-amber-200",
  confirmed: "bg-blue-100 text-blue-800 border-blue-200",
  in_progress: "bg-purple-100 text-purple-800 border-purple-200",
  completed: "bg-green-100 text-green-800 border-green-200",
  cancelled: "bg-red-100 text-red-800 border-red-200",
  new: "bg-blue-100 text-blue-800 border-blue-200",
  reviewed: "bg-amber-100 text-amber-800 border-amber-200",
  replied: "bg-purple-100 text-purple-800 border-purple-200",
  resolved: "bg-green-100 text-green-800 border-green-200",
  archived: "bg-gray-100 text-gray-700 border-gray-200",
};

const CustomerDashboard = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user, refreshUser } = useAuth();

  const [profileForm, setProfileForm] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    city: user?.city || "",
    address: user?.address || "",
  });
  const [savingProfile, setSavingProfile] = useState(false);

  const [pwForm, setPwForm] = useState({
    currentPassword: "",
    newPassword: "",
  });
  const [savingPw, setSavingPw] = useState(false);

  const { data: bookingsRes, isLoading: loadingBookings } = useQuery({
    queryKey: ["my-consultations"],
    queryFn: () =>
      apiRequest<{ success: boolean; consultations: Consultation[] }>("/consultations/my"),
  });

  const { data: enquiriesRes, isLoading: loadingEnquiries } = useQuery({
    queryKey: ["my-enquiries"],
    queryFn: () =>
      apiRequest<{ success: boolean; enquiries: Enquiry[] }>("/enquiries/my"),
  });

  const { data: reviewsRes, isLoading: loadingReviews } = useQuery({
    queryKey: ["my-reviews"],
    queryFn: () =>
      apiRequest<{ success: boolean; reviews: Review[] }>("/reviews/my"),
  });

  const bookings = bookingsRes?.consultations || [];
  const enquiries = enquiriesRes?.enquiries || [];
  const reviews = reviewsRes?.reviews || [];

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await apiRequest("/auth/me", {
        method: "PATCH",
        body: JSON.stringify(profileForm),
      });
      await refreshUser();
      toast.success("Profile updated successfully.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update profile.");
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingPw(true);
    try {
      const res = await apiRequest<{ success: boolean; message: string }>(
        "/auth/change-password",
        {
          method: "PATCH",
          body: JSON.stringify(pwForm),
        }
      );
      toast.success(res.message);
      setPwForm({ currentPassword: "", newPassword: "" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not change password.");
    } finally {
      setSavingPw(false);
    }
  };

  return (
    <main className="min-h-screen bg-background py-10">
      <div className="container mx-auto px-4 max-w-6xl">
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
              Welcome, {user?.name}
            </h1>
            <p className="text-muted-foreground">
              Track your consultations, submitted enquiries, reviews, and profile details.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={() => navigate("/booking")}
              className="bg-primary hover:bg-primary/90 text-foreground"
            >
              Book Consultation
            </Button>
            {user?.role === "admin" && (
              <Button variant="outline" onClick={() => navigate("/admin")}>
                Admin Panel
              </Button>
            )}
          </div>
        </div>

        {/* Summary Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Card className="p-5 bg-card border-primary/20 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Consultations</p>
              <p className="text-3xl font-heading font-bold">{bookings.length}</p>
            </div>
            <CalendarCheck className="w-8 h-8 text-primary" />
          </Card>
          <Card className="p-5 bg-card border-primary/20 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Enquiries & Designs</p>
              <p className="text-3xl font-heading font-bold">{enquiries.length}</p>
            </div>
            <MessageSquare className="w-8 h-8 text-primary" />
          </Card>
          <Card className="p-5 bg-card border-primary/20 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">My Reviews</p>
              <p className="text-3xl font-heading font-bold">{reviews.length}</p>
            </div>
            <Star className="w-8 h-8 text-primary" />
          </Card>
        </div>

        <Tabs defaultValue="consultations" className="w-full">
          <TabsList className="bg-card border border-primary/20 mb-6 flex-wrap h-auto">
            <TabsTrigger value="consultations">Consultations</TabsTrigger>
            <TabsTrigger value="enquiries">Enquiries & Designs</TabsTrigger>
            <TabsTrigger value="reviews">My Reviews</TabsTrigger>
            <TabsTrigger value="profile">Profile & Security</TabsTrigger>
          </TabsList>

          {/* Consultations */}
          <TabsContent value="consultations" className="space-y-4">
            {loadingBookings ? (
              <div className="py-12 flex justify-center">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            ) : bookings.length === 0 ? (
              <Card className="p-10 text-center bg-card border-primary/20">
                <p className="text-muted-foreground mb-4">
                  You haven't booked any consultations yet.
                </p>
                <Button onClick={() => navigate("/booking")} className="bg-primary text-foreground">
                  Schedule Your First Consultation
                </Button>
              </Card>
            ) : (
              bookings.map((b) => (
                <Card key={b._id} className="p-6 bg-card border-primary/20">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="font-heading text-xl font-semibold">
                        {b.propertyType || "Interior Consultation"}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {b.preferredDate} at {b.preferredTime}
                        {b.location ? ` · ${b.location}` : ""}
                      </p>
                    </div>
                    <Badge className={`capitalize border ${STATUS_STYLE[b.status] || ""}`}>
                      {b.status.replace("_", " ")}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-2">
                    {b.designStyle && <span>Style: <strong className="text-foreground">{b.designStyle}</strong></span>}
                    {b.propertySize && <span>Size: <strong className="text-foreground">{b.propertySize}</strong></span>}
                    {b.budgetRange && <span>Budget: <strong className="text-foreground">{b.budgetRange}</strong></span>}
                  </div>
                  {b.message && <p className="text-sm text-foreground/80 mt-2">{b.message}</p>}
                  {b.adminNotes && (
                    <div className="mt-3 p-3 rounded-lg bg-background border border-primary/20 text-sm">
                      <span className="font-semibold">Team Note:</span> {b.adminNotes}
                    </div>
                  )}
                </Card>
              ))
            )}
          </TabsContent>

          {/* Enquiries */}
          <TabsContent value="enquiries" className="space-y-4">
            {loadingEnquiries ? (
              <div className="py-12 flex justify-center">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            ) : enquiries.length === 0 ? (
              <Card className="p-10 text-center bg-card border-primary/20">
                <p className="text-muted-foreground">No enquiries submitted yet.</p>
              </Card>
            ) : (
              enquiries.map((e) => (
                <Card key={e._id} className="p-6 bg-card border-primary/20">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                    <div>
                      <Badge variant="outline" className="mb-1 capitalize">
                        {e.type.replace("_", " ")}
                      </Badge>
                      <h3 className="font-semibold">{e.subject || "Design Enquiry"}</h3>
                    </div>
                    <Badge className={`capitalize border ${STATUS_STYLE[e.status] || ""}`}>
                      {e.status}
                    </Badge>
                  </div>
                  {e.message && <p className="text-sm text-foreground/80 mb-3">{e.message}</p>}
                  {e.attachments && e.attachments.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-3">
                      {e.attachments.map((att, idx) => (
                        <a
                          key={att._id || idx}
                          href={resolveMediaUrl(att.url)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full bg-background border border-primary/20 hover:bg-primary/10"
                        >
                          <Paperclip className="w-3 h-3" />
                          {att.originalName || `Attachment ${idx + 1}`}
                        </a>
                      ))}
                    </div>
                  )}
                  {e.adminReply && (
                    <div className="p-3 rounded-lg bg-background border border-primary/20 text-sm">
                      <span className="font-semibold">Team Reply:</span> {e.adminReply}
                    </div>
                  )}
                </Card>
              ))
            )}
          </TabsContent>

          {/* Reviews */}
          <TabsContent value="reviews" className="space-y-4">
            {loadingReviews ? (
              <div className="py-12 flex justify-center">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            ) : reviews.length === 0 ? (
              <Card className="p-10 text-center bg-card border-primary/20">
                <p className="text-muted-foreground mb-3">You haven't submitted a review yet.</p>
                <Button variant="outline" onClick={() => navigate("/#reviews")}>
                  Write a Review
                </Button>
              </Card>
            ) : (
              reviews.map((r) => (
                <Card key={r._id} className="p-6 bg-card border-primary/20">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex gap-1">
                      {[...Array(r.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <Badge className={r.isApproved ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}>
                      {r.isApproved ? "Published" : "Pending Approval"}
                    </Badge>
                  </div>
                  <p className="italic text-foreground/80">"{r.text}"</p>
                  <p className="text-xs text-muted-foreground mt-2">{r.location}</p>
                </Card>
              ))
            )}
          </TabsContent>

          {/* Profile */}
          <TabsContent value="profile">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6 bg-card border-primary/20">
                <h3 className="font-heading text-xl font-semibold flex items-center gap-2 mb-4">
                  <UserIcon className="w-5 h-5 text-primary" />
                  Personal Details
                </h3>
                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div>
                    <Label>Email</Label>
                    <Input value={user?.email || ""} disabled className="bg-muted mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="prof-name">Full Name</Label>
                    <Input
                      id="prof-name"
                      required
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                      className="bg-input border-primary/20 mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="prof-phone">Phone</Label>
                    <Input
                      id="prof-phone"
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                      className="bg-input border-primary/20 mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="prof-city">City</Label>
                    <Input
                      id="prof-city"
                      value={profileForm.city}
                      onChange={(e) => setProfileForm({ ...profileForm, city: e.target.value })}
                      className="bg-input border-primary/20 mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="prof-address">Address</Label>
                    <Input
                      id="prof-address"
                      value={profileForm.address}
                      onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                      className="bg-input border-primary/20 mt-1"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={savingProfile}
                    className="bg-primary hover:bg-primary/90 text-foreground"
                  >
                    {savingProfile && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                    Save Changes
                  </Button>
                </form>
              </Card>

              <Card className="p-6 bg-card border-primary/20 h-fit">
                <h3 className="font-heading text-xl font-semibold mb-4">Change Password</h3>
                <form onSubmit={handleChangePassword} className="space-y-4">
                  <div>
                    <Label htmlFor="cur-pw">Current Password</Label>
                    <Input
                      id="cur-pw"
                      type="password"
                      required
                      value={pwForm.currentPassword}
                      onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })}
                      className="bg-input border-primary/20 mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="new-pw">New Password</Label>
                    <Input
                      id="new-pw"
                      type="password"
                      required
                      minLength={6}
                      value={pwForm.newPassword}
                      onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })}
                      className="bg-input border-primary/20 mt-1"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={savingPw}
                    className="bg-primary hover:bg-primary/90 text-foreground"
                  >
                    {savingPw && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                    Update Password
                  </Button>
                </form>
                <Button
                  variant="ghost"
                  className="mt-4 text-xs text-muted-foreground"
                  onClick={() => queryClient.invalidateQueries()}
                >
                  Refresh Dashboard Data
                </Button>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
};

export default CustomerDashboard;
