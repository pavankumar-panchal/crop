import { useState, useRef } from "react";
import { Upload, Image as ImageIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

interface ImageUploadProps {
  onImageSelect: (file: File, preview: string) => void;
  onAnalyze: () => void;
  isAnalyzing: boolean;
  selectedImage: string | null;
  onClear: () => void;
}

const ImageUpload = ({ onImageSelect, onAnalyze, isAnalyzing, selectedImage, onClear }: ImageUploadProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileSelect = (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast({
        title: "Invalid file type",
        description: "Please upload an image file (JPG, PNG, WEBP)",
        variant: "destructive",
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const preview = e.target?.result as string;
      onImageSelect(file, preview);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileSelect(file);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <Card className="p-8 bg-zinc-900/40 backdrop-blur-xl border border-white/5 shadow-2xl shadow-black/20">
          {!selectedImage ? (
            <div
              onDrop={handleDrop}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              className={`border-2 border-dashed rounded-lg p-12 text-center transition-all cursor-pointer ${
                isDragging
                  ? "border-primary/50 bg-primary/10 scale-105"
                  : "border-zinc-700/50 hover:border-primary/30 hover:bg-zinc-800/50"
              }`}
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileInput}
                className="hidden"
              />
              
                              <div className="flex flex-col items-center gap-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl"></div>
                  <div className="relative p-8 bg-zinc-900/80 backdrop-blur-2xl rounded-full border border-white/10 shadow-xl shadow-primary/10 hover:shadow-primary/20 transition-all duration-300">
                    <Upload className="w-16 h-16 text-primary/90 animate-float" />
                  </div>
                </div>
                
                <div className="space-y-3 text-center">
                  <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-zinc-200 via-white to-zinc-200 animate-pulse">
                    Upload Crop Image
                  </h3>
                  <p className="text-zinc-400/80 text-lg">
                    Drag and drop or click to select an image of your plant
                  </p>
                </div>

                <Button variant="outline" size="lg" 
                  className="mt-4 border-zinc-800 bg-zinc-900/80 backdrop-blur-2xl text-zinc-300 hover:bg-zinc-800/50 hover:border-primary/30 hover:text-white transition-all duration-300 shadow-lg shadow-black/20">
                  <ImageIcon className="w-5 h-5 mr-2" />
                  Select Image
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="relative rounded-lg overflow-hidden bg-zinc-900/50 backdrop-blur-sm p-1 border border-white/5 shadow-2xl shadow-black/20">
                <img
                  src={selectedImage}
                  alt="Selected crop"
                  className="w-full h-auto max-h-96 object-contain rounded-lg"
                />
                <Button
                  variant="destructive"
                  size="icon"
                  className="absolute top-4 right-4 bg-red-500/20 hover:bg-red-500/40 backdrop-blur-xl border border-red-500/20"
                  onClick={onClear}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <Button
                onClick={onAnalyze}
                disabled={isAnalyzing}
                className="w-full bg-gradient-to-r from-primary/80 to-accent/80 hover:from-primary hover:to-accent text-zinc-100 shadow-xl shadow-primary/10 hover:shadow-primary/30 transition-all duration-300 backdrop-blur-xl border border-white/10"
                size="lg"
              >
                {isAnalyzing ? (
                  <>
                    <div className="animate-spin rounded-full h-6 w-6 border-2 border-zinc-200 border-t-transparent mr-3" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <ImageIcon className="w-6 h-6 mr-2" />
                    Analyze Disease
                  </>
                )}
              </Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default ImageUpload;
