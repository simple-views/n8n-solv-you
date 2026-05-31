import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { formatDistanceToNow } from "date-fns";
import { Loader2, Search, LogOut, Mail, MailOpen, CheckCircle2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";

type Submission = {
  id: string;
  name: string;
  email: string;
  message: string;
  is_read: boolean;
  created_at: string;
};

const AdminPage = () => {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "unread" | "read">("all");

  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate("/auth", { replace: true });
        return;
      }
      const { data: roles } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", session.user.id);
      const admin = !!roles?.some((r) => r.role === "admin");
      setIsAdmin(admin);
      setChecking(false);
      if (admin) await fetchSubmissions();
    };
    init();

    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      if (!session) navigate("/auth", { replace: true });
    });
    return () => sub.subscription.unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchSubmissions = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("contact_submissions")
      .select("*")
      .order("created_at", { ascending: false });
    setLoading(false);
    if (error) {
      toast({ title: "Failed to load", description: error.message, variant: "destructive" });
      return;
    }
    setSubmissions(data ?? []);
  };

  const toggleRead = async (s: Submission) => {
    const next = !s.is_read;
    setSubmissions((cur) => cur.map((x) => (x.id === s.id ? { ...x, is_read: next } : x)));
    const { error } = await supabase
      .from("contact_submissions")
      .update({ is_read: next })
      .eq("id", s.id);
    if (error) {
      toast({ title: "Update failed", description: error.message, variant: "destructive" });
      setSubmissions((cur) => cur.map((x) => (x.id === s.id ? { ...x, is_read: !next } : x)));
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/auth", { replace: true });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return submissions.filter((s) => {
      if (filter === "unread" && s.is_read) return false;
      if (filter === "read" && !s.is_read) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.message.toLowerCase().includes(q)
      );
    });
  }, [submissions, query, filter]);

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#020617" }}>
        <Loader2 className="h-6 w-6 animate-spin text-white/60" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center" style={{ background: "#020617" }}>
        <h1 className="text-2xl font-bold text-white mb-2">Not authorized</h1>
        <p className="text-white/60 mb-6 max-w-md">
          Your account doesn't have admin access. Ask the project owner to grant you the admin role.
        </p>
        <Button onClick={handleSignOut} variant="outline" className="border-white/20 text-white hover:bg-white/10">
          <LogOut className="mr-2 h-4 w-4" /> Sign out
        </Button>
      </div>
    );
  }

  const unreadCount = submissions.filter((s) => !s.is_read).length;

  return (
    <div className="min-h-screen px-4 md:px-8 py-8" style={{ background: "#020617" }}>
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold font-display text-white">Contact Submissions</h1>
            <p className="text-white/50 text-sm mt-1">
              {submissions.length} total · {unreadCount} unread
            </p>
          </div>
          <Button onClick={handleSignOut} variant="outline" className="border-white/20 text-white hover:bg-white/10">
            <LogOut className="mr-2 h-4 w-4" /> Sign out
          </Button>
        </div>

        <div className="flex gap-3 mb-5 flex-wrap">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
            <Input
              placeholder="Search by name, email or message..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9 bg-white/5 border-white/10 text-white placeholder:text-white/30"
            />
          </div>
          <div className="flex gap-1 p-1 rounded-md border border-white/10 bg-white/5">
            {(["all", "unread", "read"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 text-xs rounded transition-colors capitalize ${
                  filter === f ? "bg-white/15 text-white" : "text-white/50 hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-6 w-6 animate-spin text-white/60" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-white/50">No submissions found.</div>
        ) : (
          <div className="space-y-3">
            {filtered.map((s) => (
              <div
                key={s.id}
                className={`rounded-xl p-5 border backdrop-blur-md transition-colors ${
                  s.is_read ? "border-white/5 bg-white/[0.02]" : "border-sky-500/25 bg-sky-500/[0.04]"
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-2 flex-wrap">
                  <div className="flex items-center gap-2 flex-wrap">
                    {s.is_read ? (
                      <MailOpen className="h-4 w-4 text-white/40" />
                    ) : (
                      <Mail className="h-4 w-4 text-sky-400" />
                    )}
                    <span className="font-semibold text-white">{s.name}</span>
                    <a
                      href={`mailto:${s.email}`}
                      className="text-sm text-sky-400 hover:underline"
                    >
                      {s.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-white/40">
                      {formatDistanceToNow(new Date(s.created_at), { addSuffix: true })}
                    </span>
                    <button
                      onClick={() => toggleRead(s)}
                      className="text-xs flex items-center gap-1 px-2 py-1 rounded border border-white/10 text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      {s.is_read ? "Mark unread" : "Mark read"}
                    </button>
                  </div>
                </div>
                <p className="text-white/70 text-sm whitespace-pre-wrap leading-relaxed">{s.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;
