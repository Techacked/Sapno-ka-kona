import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { apiRequest, type User } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";

const ResetPassword = () => {
  const { token } = useParams<{ token: string }>();
  const navigate = useNavigate();
  const { setSession } = useAuth();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      toast.error("Passwords do not match.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await apiRequest<{
        success: boolean;
        message: string;
        token: string;
        user: User;
      }>(`/auth/reset-password/${token}`, {
        method: "POST",
        body: JSON.stringify({ password }),
      });
      setSession(res.token, res.user);
      toast.success(res.message);
      navigate("/dashboard");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Reset failed or link expired.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
      <Card className="w-full max-w-md p-8 bg-card shadow-elegant border border-primary/20">
        <h1 className="text-3xl font-heading font-bold text-center mb-2">
          Set New Password
        </h1>
        <p className="text-sm text-muted-foreground text-center mb-6">
          Choose a strong password for your Sapnon Ka Kona account.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="new-pw">New Password</Label>
            <Input
              id="new-pw"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-input border-primary/20 mt-1"
              placeholder="••••••••"
            />
          </div>
          <div>
            <Label htmlFor="confirm-pw">Confirm New Password</Label>
            <Input
              id="confirm-pw"
              type="password"
              required
              minLength={6}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="bg-input border-primary/20 mt-1"
              placeholder="••••••••"
            />
          </div>
          <Button
            type="submit"
            disabled={submitting}
            className="w-full bg-primary hover:bg-primary/90 text-foreground"
          >
            {submitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            Reset Password
          </Button>
        </form>
      </Card>
    </main>
  );
};

export default ResetPassword;
