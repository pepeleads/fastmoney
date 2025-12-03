import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Save } from "lucide-react";

interface PageBuilderSettings {
  relatedSearch: string;
  logoUrl: string;
  mainImageUrl: string;
  headline: string;
  description: string;
  emailPlaceholder: string;
  ctaButtonText: string;
  backgroundColor: string;
  backgroundImageUrl: string;
  targetUrl: string;
}

const defaultSettings: PageBuilderSettings = {
  relatedSearch: "",
  logoUrl: "",
  mainImageUrl: "",
  headline: "",
  description: "",
  emailPlaceholder: "Enter your email",
  ctaButtonText: "Get Started",
  backgroundColor: "#ffffff",
  backgroundImageUrl: "",
  targetUrl: "",
};

// Mock related searches - in a real app, this would come from your database
const relatedSearches = [
  { id: "1", name: "Celebrity News & Drama (WR 2, Pre 2)" },
  { id: "2", name: "Tech Updates & Reviews" },
  { id: "3", name: "Health & Wellness Tips" },
  { id: "4", name: "Finance & Investment" },
];

const PageBuilderTab = () => {
  const [settings, setSettings] = useState<PageBuilderSettings>(defaultSettings);

  useEffect(() => {
    const saved = localStorage.getItem("pageBuilderSettings");
    if (saved) {
      try {
        setSettings(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load settings");
      }
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem("pageBuilderSettings", JSON.stringify(settings));
    toast.success("Pre-Landing Page updated successfully!");
  };

  return (
    <div className="max-w-3xl mx-auto">
      <Card className="p-6 bg-card border-border">
        <h2 className="text-xl font-bold text-foreground mb-6">Pre-Landing Page Builder</h2>
        
        <div className="space-y-5">
          {/* Select Related Search */}
          <div>
            <Label htmlFor="relatedSearch" className="text-foreground text-sm">Select Related Search</Label>
            <Select
              value={settings.relatedSearch}
              onValueChange={(value) => setSettings({ ...settings, relatedSearch: value })}
            >
              <SelectTrigger className="mt-1.5">
                <SelectValue placeholder="Select a related search..." />
              </SelectTrigger>
              <SelectContent>
                {relatedSearches.map((search) => (
                  <SelectItem key={search.id} value={search.id}>
                    {search.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="border-t border-border pt-5">
            <h3 className="text-base font-semibold text-foreground mb-4">Edit Pre-Landing Page</h3>
            
            {/* Logo URL */}
            <div className="mb-4">
              <Label htmlFor="logoUrl" className="text-foreground text-sm">Logo URL</Label>
              <Input
                id="logoUrl"
                value={settings.logoUrl}
                onChange={(e) => setSettings({ ...settings, logoUrl: e.target.value })}
                placeholder="https://example.com/logo.png"
                className="mt-1.5"
              />
            </div>

            {/* Main Image URL */}
            <div className="mb-4">
              <Label htmlFor="mainImageUrl" className="text-foreground text-sm">Main Image URL</Label>
              <Input
                id="mainImageUrl"
                value={settings.mainImageUrl}
                onChange={(e) => setSettings({ ...settings, mainImageUrl: e.target.value })}
                placeholder="https://example.com/main-image.jpg"
                className="mt-1.5"
              />
            </div>

            {/* Headline */}
            <div className="mb-4">
              <Label htmlFor="headline" className="text-foreground text-sm">Headline</Label>
              <Input
                id="headline"
                value={settings.headline}
                onChange={(e) => setSettings({ ...settings, headline: e.target.value })}
                placeholder="Celebrity News & Drama"
                className="mt-1.5"
              />
            </div>

            {/* Description */}
            <div className="mb-4">
              <Label htmlFor="description" className="text-foreground text-sm">Description</Label>
              <Textarea
                id="description"
                value={settings.description}
                onChange={(e) => setSettings({ ...settings, description: e.target.value })}
                placeholder="Describe what users will get..."
                className="mt-1.5 min-h-[80px]"
              />
            </div>

            {/* Email Placeholder */}
            <div className="mb-4">
              <Label htmlFor="emailPlaceholder" className="text-foreground text-sm">Email Placeholder</Label>
              <Input
                id="emailPlaceholder"
                value={settings.emailPlaceholder}
                onChange={(e) => setSettings({ ...settings, emailPlaceholder: e.target.value })}
                placeholder="Enter your email"
                className="mt-1.5"
              />
            </div>

            {/* CTA Button Text */}
            <div className="mb-4">
              <Label htmlFor="ctaButtonText" className="text-foreground text-sm">CTA Button Text</Label>
              <Input
                id="ctaButtonText"
                value={settings.ctaButtonText}
                onChange={(e) => setSettings({ ...settings, ctaButtonText: e.target.value })}
                placeholder="Get Started"
                className="mt-1.5"
              />
            </div>

            {/* Background Color */}
            <div className="mb-4">
              <Label htmlFor="backgroundColor" className="text-foreground text-sm">Background Color</Label>
              <div className="flex gap-2 mt-1.5">
                <Input
                  id="backgroundColor"
                  type="color"
                  value={settings.backgroundColor}
                  onChange={(e) => setSettings({ ...settings, backgroundColor: e.target.value })}
                  className="w-16 h-10 p-1 cursor-pointer"
                />
                <Input
                  value={settings.backgroundColor}
                  onChange={(e) => setSettings({ ...settings, backgroundColor: e.target.value })}
                  placeholder="#ffffff"
                  className="flex-1"
                />
              </div>
            </div>

            {/* Background Image URL */}
            <div className="mb-4">
              <Label htmlFor="backgroundImageUrl" className="text-foreground text-sm">Background Image URL (optional)</Label>
              <Input
                id="backgroundImageUrl"
                value={settings.backgroundImageUrl}
                onChange={(e) => setSettings({ ...settings, backgroundImageUrl: e.target.value })}
                placeholder="https://example.com/background.jpg"
                className="mt-1.5"
              />
            </div>

            {/* Target URL */}
            <div className="mb-6">
              <Label htmlFor="targetUrl" className="text-foreground text-sm">Target URL (where to redirect after email capture)</Label>
              <Input
                id="targetUrl"
                value={settings.targetUrl}
                onChange={(e) => setSettings({ ...settings, targetUrl: e.target.value })}
                placeholder="https://example.com"
                className="mt-1.5"
              />
            </div>
          </div>

          <Button 
            onClick={handleSave}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            Update Pre-Landing Page
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default PageBuilderTab;
