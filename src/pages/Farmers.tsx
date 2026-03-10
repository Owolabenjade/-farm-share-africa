import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";

const steps = ["Farm Details", "Crop & Financials", "Review & Submit"];

const Farmers = () => {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    farmName: "", location: "", country: "", size: "",
    crop: "", targetFunding: "", tokenPrice: "", expectedROI: "",
    description: "",
  });

  const update = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));
  const progress = ((step + 1) / steps.length) * 100;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-20 pb-12">
        <div className="container mx-auto px-4 md:px-6 max-w-2xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-display font-bold text-foreground">Register Your Farm</h1>
            <p className="text-muted-foreground text-sm mt-2">List your farm and access global investment capital</p>
          </div>

          {/* Stepper */}
          <div className="mb-8">
            <Progress value={progress} className="h-2 mb-4" />
            <div className="flex justify-between">
              {steps.map((s, i) => (
                <div key={s} className="flex items-center gap-2">
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                    i <= step ? "gradient-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}>
                    {i < step ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
                  </div>
                  <span className={`text-xs hidden sm:inline ${i <= step ? "text-foreground font-medium" : "text-muted-foreground"}`}>{s}</span>
                </div>
              ))}
            </div>
          </div>

          <Card className="glass">
            <CardContent className="pt-6 space-y-5">
              {step === 0 && (
                <div className="space-y-4 animate-fade-in">
                  <div className="space-y-2">
                    <Label htmlFor="farmName">Farm Name</Label>
                    <Input id="farmName" placeholder="e.g. Sunrise Cassava Farm" value={form.farmName} onChange={(e) => update("farmName", e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input id="location" placeholder="e.g. Ogun State" value={form.location} onChange={(e) => update("location", e.target.value)} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Country</Label>
                      <Select value={form.country} onValueChange={(v) => update("country", v)}>
                        <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Nigeria">Nigeria</SelectItem>
                          <SelectItem value="Ghana">Ghana</SelectItem>
                          <SelectItem value="Kenya">Kenya</SelectItem>
                          <SelectItem value="Tanzania">Tanzania</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="size">Farm Size (hectares)</Label>
                      <Input id="size" type="number" placeholder="50" value={form.size} onChange={(e) => update("size", e.target.value)} />
                    </div>
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-4 animate-fade-in">
                  <div className="space-y-2">
                    <Label>Primary Crop</Label>
                    <Select value={form.crop} onValueChange={(v) => update("crop", v)}>
                      <SelectTrigger><SelectValue placeholder="Select crop" /></SelectTrigger>
                      <SelectContent>
                        {["Cassava", "Cocoa", "Coffee", "Maize", "Rice", "Millet"].map((c) => (
                          <SelectItem key={c} value={c}>{c}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="target">Target ($)</Label>
                      <Input id="target" type="number" placeholder="50000" value={form.targetFunding} onChange={(e) => update("targetFunding", e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="price">Token Price ($)</Label>
                      <Input id="price" type="number" placeholder="25" value={form.tokenPrice} onChange={(e) => update("tokenPrice", e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="roi">Expected ROI (%)</Label>
                      <Input id="roi" type="number" placeholder="18" value={form.expectedROI} onChange={(e) => update("expectedROI", e.target.value)} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="desc">Description</Label>
                    <Textarea id="desc" rows={4} placeholder="Describe your farm, operations, and what makes it a good investment..." value={form.description} onChange={(e) => update("description", e.target.value)} />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="font-sans font-semibold text-foreground">Review Your Submission</h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    {[
                      ["Farm Name", form.farmName],
                      ["Location", `${form.location}, ${form.country}`],
                      ["Size", `${form.size} hectares`],
                      ["Crop", form.crop],
                      ["Target Funding", `$${Number(form.targetFunding).toLocaleString()}`],
                      ["Token Price", `$${form.tokenPrice}`],
                      ["Expected ROI", `${form.expectedROI}%`],
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-md bg-secondary/60 px-3 py-2">
                        <span className="text-xs text-muted-foreground">{label}</span>
                        <p className="font-medium text-foreground">{value || "—"}</p>
                      </div>
                    ))}
                  </div>
                  {form.description && (
                    <div className="rounded-md bg-secondary/60 px-3 py-2">
                      <span className="text-xs text-muted-foreground">Description</span>
                      <p className="text-sm text-foreground mt-1">{form.description}</p>
                    </div>
                  )}
                </div>
              )}

              <div className="flex justify-between pt-4">
                <Button variant="outline" disabled={step === 0} onClick={() => setStep(step - 1)}>
                  <ArrowLeft className="h-4 w-4 mr-1" /> Back
                </Button>
                {step < steps.length - 1 ? (
                  <Button className="gradient-primary border-0" onClick={() => setStep(step + 1)}>
                    Next <ArrowRight className="h-4 w-4 ml-1" />
                  </Button>
                ) : (
                  <Button className="gradient-primary border-0">Submit Farm</Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Farmers;
