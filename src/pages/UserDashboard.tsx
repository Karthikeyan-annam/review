import { useEffect, useState } from "react";
import Layout from "@/components/layout/Layout";
import PropertyForm from "@/components/forms/PropertyForm";
import RecommendationCard from "@/components/recommendations/RecommendationCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Home,
  PlusCircle,
  LayoutGrid,
  User,
  Settings,
  Bell,
  TrendingUp,
  IndianRupee,
  Building2,
  LogOut,
} from "lucide-react";
import { supabase } from "@/utils/supabase";
import { toast } from "sonner";

const UserDashboard = () => {
  const [user, setUser] = useState<any>(null);
  const [property, setProperty] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  const hasSubmittedProperty = Boolean(property);

  /* ---------------- AUTH GUARD ---------------- */
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        window.location.href = "/login";
      } else {
        setUser(data.session.user);
      }
    });
  }, []);

  /* ---------------- FETCH PROPERTY ---------------- */
  const fetchProperty = async (userId: string) => {
    const { data } = await supabase
      .from("properties")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();

    setProperty(data);
    setLoading(false);
  };

  useEffect(() => {
    if (user) fetchProperty(user.id);
  }, [user]);

  /* ---------------- SUBMIT PROPERTY ---------------- */
  const handlePropertySubmit = async (data: any) => {
    if (!user) return;

    const { error } = await supabase.from("properties").insert({
      user_id: user.id,
      location: data.location,
      property_type: data.propertyType,
      area: data.area,
      budget: data.budget,
    });

    if (error) {
      toast.error("Failed to save property");
      return;
    }

    toast.success("Property submitted successfully");
    await fetchProperty(user.id);
    setActiveTab("recommendations");
  };

  /* ---------------- LOGOUT ---------------- */
  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      toast.error("Logout failed");
      return;
    }

    toast.success("Logged out successfully");
    window.location.href = "/"; // redirect to home
  };

  if (loading) return null;

  /* ---------------- RECOMMENDATIONS ---------------- */
  const recommendations = [
    {
      title: "Modular Kitchen Upgrade",
      description: "Modern modular kitchen with premium fittings.",
      estimatedCost: "₹2.5L - ₹4L",
      valueIncrease: "₹8L - ₹12L",
      timeframe: "2-3 weeks",
      category: "Interior",
      priority: "high" as const,
    },
    {
      title: "Bathroom Renovation",
      description: "Wall-mounted WC, rain shower, anti-skid tiles.",
      estimatedCost: "₹80K - ₹1.5L",
      valueIncrease: "₹3L - ₹5L",
      timeframe: "1-2 weeks",
      category: "Interior",
      priority: "high" as const,
    },
    {
      title: "Fresh Paint & Wall Treatment",
      description: "Premium interior paint & accent walls.",
      estimatedCost: "₹50K - ₹1L",
      valueIncrease: "₹2L - ₹4L",
      timeframe: "5-7 days",
      category: "Interior",
      priority: "medium" as const,
    },
  ];

  return (
    <Layout showFooter={false}>
      <div className="min-h-screen bg-muted/30">
        <div className="container mx-auto px-4 py-8">

          {/* HEADER */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold">Dashboard</h1>
              <p className="text-muted-foreground">
                Manage your properties and recommendations
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Bell />
              <Settings />

              {/* LOGOUT */}
              <Button
                variant="ghost"
                size="icon"
                onClick={handleLogout}
                title="Logout"
              >
                <LogOut className="text-destructive" />
              </Button>

              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <User className="text-white" />
              </div>
            </div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard label="Properties Submitted" value={hasSubmittedProperty ? "1" : "0"} icon={Building2} />
            <StatCard label="Recommendations" value={hasSubmittedProperty ? "3" : "0"} icon={LayoutGrid} />
            <StatCard label="Value Increase" value={hasSubmittedProperty ? "₹18L+" : "—"} icon={TrendingUp} />
            <StatCard label="Investment" value={hasSubmittedProperty ? "₹5L - ₹10L" : "—"} icon={IndianRupee} />
          </div>

          {/* TABS */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="submit">Submit Property</TabsTrigger>
              <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
            </TabsList>

            {/* OVERVIEW */}
            <TabsContent value="overview">
              {!hasSubmittedProperty ? (
                <Card className="text-center py-12">
                  <Home className="mx-auto mb-4" />
                  <h3 className="text-xl font-semibold">No Property Yet</h3>
                  <Button className="mt-4" onClick={() => setActiveTab("submit")}>
                    Submit Property
                  </Button>
                </Card>
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle>Your Property</CardTitle>
                    <CardDescription>{property.location}</CardDescription>
                  </CardHeader>
                  <CardContent className="grid grid-cols-2 gap-4">
                    <Info label="Type" value={property.property_type} />
                    <Info label="Area" value={property.area} />
                    <Info label="Budget" value={property.budget} />
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* SUBMIT */}
            <TabsContent value="submit">
              <PropertyForm onSubmit={handlePropertySubmit} />
            </TabsContent>

            {/* RECOMMENDATIONS */}
            <TabsContent value="recommendations">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendations.map((rec) => (
                  <RecommendationCard key={rec.title} {...rec} />
                ))}
              </div>
            </TabsContent>
          </Tabs>

        </div>
      </div>
    </Layout>
  );
};

/* ---------- SMALL UI COMPONENTS ---------- */
const StatCard = ({ label, value, icon: Icon }: any) => (
  <Card>
    <CardContent className="p-6 flex gap-3 items-center">
      <Icon className="text-primary" />
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-xl font-bold">{value}</p>
      </div>
    </CardContent>
  </Card>
);

const Info = ({ label, value }: any) => (
  <div>
    <p className="text-sm text-muted-foreground">{label}</p>
    <p className="font-medium">{value}</p>
  </div>
);

export default UserDashboard;
