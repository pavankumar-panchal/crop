import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Hero from "@/components/Hero";
import ImageUpload from "@/components/ImageUpload";
import DiagnosisResult from "@/components/DiagnosisResult";
import DiagnosisHistory from "@/components/DiagnosisHistory";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Scan, History } from "lucide-react";

const Index = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [diagnosis, setDiagnosis] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<string>("analyze");
  const { toast } = useToast();

  const handleImageSelect = (file: File, preview: string) => {
    setSelectedFile(file);
    setSelectedImage(preview);
    setDiagnosis(null);
  };

  const handleClear = () => {
    setSelectedFile(null);
    setSelectedImage(null);
    setDiagnosis(null);
  };

  const handleNewAnalysis = () => {
    setDiagnosis(null);
    setSelectedFile(null);
    setSelectedImage(null);
    setActiveTab("analyze");
  };

  const handleSelectDiagnosis = async (id: string) => {
    try {
      const { data, error } = await supabase
        .from("diagnoses")
        .select("*")
        .eq("id", id)
        .single();

      if (error) throw error;

      setDiagnosis(data);
      setActiveTab("analyze");
      
      toast({
        title: "Diagnosis loaded",
        description: "Viewing previous analysis",
      });
    } catch (error: any) {
      console.error("Error loading diagnosis:", error);
      toast({
        title: "Error",
        description: "Failed to load diagnosis",
        variant: "destructive",
      });
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile || !selectedImage) return;

    setIsAnalyzing(true);
    try {
      const { data, error } = await supabase.functions.invoke("analyze-crop", {
        body: { image: selectedImage },
      });

      if (error) throw error;

      setDiagnosis(data.diagnosis);
      toast({
        title: "Analysis complete!",
        description: "Your crop has been analyzed successfully.",
      });
    } catch (error: any) {
      console.error("Analysis error:", error);
      toast({
        title: "Analysis failed",
        description: error.message || "Failed to analyze the image. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-zinc-900 text-zinc-100">
      <Hero />
      
      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-5xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 mb-8 bg-black/30 backdrop-blur-xl border border-white/10 rounded-lg p-1">
            <TabsTrigger
              value="analyze"
              className="flex items-center gap-2 text-zinc-400 hover:text-zinc-100 data-[state=active]:bg-primary/20 data-[state=active]:text-primary transition-all duration-300 rounded-md"
            >
              <Scan className="w-4 h-4" />
              Analyze Crop
            </TabsTrigger>
            <TabsTrigger
              value="history"
              className="flex items-center gap-2 text-zinc-400 hover:text-zinc-100 data-[state=active]:bg-primary/20 data-[state=active]:text-primary transition-all duration-300 rounded-md"
            >
              <History className="w-4 h-4" />
              History
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="analyze" className="mt-0">
            {!diagnosis ? (
              <ImageUpload
                onImageSelect={handleImageSelect}
                onAnalyze={handleAnalyze}
                isAnalyzing={isAnalyzing}
                selectedImage={selectedImage}
                onClear={handleClear}
              />
            ) : (
              <DiagnosisResult diagnosis={diagnosis} onNewAnalysis={handleNewAnalysis} />
            )}
          </TabsContent>
          
          <TabsContent value="history" className="mt-0">
            <DiagnosisHistory onSelectDiagnosis={handleSelectDiagnosis} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Index;
