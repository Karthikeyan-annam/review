import { useEffect, useState } from "react";
import { supabase } from "@/utils/supabase";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";

/* UI imports (UNCHANGED) */
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle, DialogTrigger
} from "@/components/ui/dialog";

import {
  FileText, Settings, Users, PlusCircle, Pencil, Trash2,
  LogOut, Home, TrendingUp, Building2, Search
} from "lucide-react";

/**
 * Admin Panel (Supabase protected)
 */
const AdminPanel = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("recommendations");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  /* 🔐 AUTH GUARD */
  useEffect(() => {
    const checkAdmin = async () => {
      const { data } = await supabase.auth.getUser();

      if (!data.user) {
        navigate("/admin/login");
        return;
      }

      // ✅ admin check (change logic if needed)
      if (data.user.user_metadata?.role !== "admin") {
        toast.error("Access denied");
        navigate("/");
        return;
      }

      setLoading(false);
    };

    checkAdmin();
  }, [navigate]);

  /* 🚪 LOGOUT */
  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Logged out");
    navigate("/admin/login");
  };

  /* 🔄 MOCK DATA (later replace with Supabase DB) */
  const [recommendations, setRecommendations] = useState([
    {
      id: 1,
      title: "Modular Kitchen Upgrade",
      category: "Interior",
      estimatedCost: "₹2.5L - ₹4L",
      valueIncrease: "₹8L - ₹12L",
      priority: "high",
    },
  ]);

  const properties = [
    {
      id: 1,
      user: "Rahul Sharma",
      email: "rahul@example.com",
      location: "Bangalore",
      type: "3 BHK",
      area: "1450 sq ft",
      budget: "₹5L - ₹10L",
      submittedAt: "2024-01-15",
    },
  ];

  const priorityColors: Record<string, string> = {
    high: "bg-success text-success-foreground",
    medium: "bg-accent text-accent-foreground",
    low: "bg-secondary text-secondary-foreground",
  };

  if (loading) return <p className="p-6">Loading admin panel...</p>;

  return (
    <div className="min-h-screen bg-muted/30">
      {/* HEADER */}
      <header className="bg-background border-b sticky top-0 z-50">
        <div className="container mx-auto px-6 h-16 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Home className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl">
              Property<span className="text-primary">Pro</span>
            </span>
            <Badge variant="outline" className="ml-2">Admin</Badge>
          </Link>

          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      {/* MAIN */}
      <div className="container mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
            <TabsTrigger value="properties">Properties</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          {/* RECOMMENDATIONS */}
          <TabsContent value="recommendations">
            <Card>
              <CardHeader>
                <CardTitle>Recommendations</CardTitle>
                <CardDescription>Manage property improvements</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead />
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recommendations.map((rec) => (
                      <TableRow key={rec.id}>
                        <TableCell>{rec.title}</TableCell>
                        <TableCell>{rec.category}</TableCell>
                        <TableCell>
                          <Badge className={priorityColors[rec.priority]}>
                            {rec.priority}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon">
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* PROPERTIES */}
          <TabsContent value="properties">
            <Card>
              <CardHeader>
                <CardTitle>Submitted Properties</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableBody>
                    {properties.map((p) => (
                      <TableRow key={p.id}>
                        <TableCell>{p.user}</TableCell>
                        <TableCell>{p.location}</TableCell>
                        <TableCell>{p.type}</TableCell>
                        <TableCell>{p.budget}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* SETTINGS */}
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Admin Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <Label>Admin Email</Label>
                <Input value="admin@propertypro.in" disabled />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminPanel;
