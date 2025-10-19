import { AlertCircle, CheckCircle, Leaf, Shield, Plus } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

interface DiagnosisData {
  disease: string;
  confidence: number;
  severity: "low" | "medium" | "high";
  description: string;
  symptoms: string[];
  treatment: string[];
  prevention: string[];
}

interface DiagnosisResultProps {
  diagnosis: DiagnosisData;
  onNewAnalysis: () => void;
}

const DiagnosisResult = ({ diagnosis, onNewAnalysis }: DiagnosisResultProps) => {
  const severityColors = {
    low: "bg-primary/20 text-primary border-primary/30 backdrop-blur-xl",
    medium: "bg-accent/20 text-accent border-accent/30 backdrop-blur-xl",
    high: "bg-destructive/20 text-destructive border-destructive/30 backdrop-blur-xl",
  };

  const severityIcons = {
    low: <CheckCircle className="w-5 h-5" />,
    medium: <AlertCircle className="w-5 h-5" />,
    high: <AlertCircle className="w-5 h-5" />,
  };

  return (
    <div className="container mx-auto px-4 py-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* New Analysis Button */}
        <div className="flex justify-end">
          <Button
            onClick={onNewAnalysis}
            className="bg-gradient-to-r from-primary/80 to-accent/80 hover:from-primary hover:to-accent text-zinc-100 shadow-lg shadow-primary/10 hover:shadow-primary/30 transition-all duration-300"
            size="lg"
          >
            <Plus className="w-5 h-5 mr-2" />
            New Analysis
          </Button>
        </div>
        {/* Main diagnosis card */}
        <Card className="bg-black/30 backdrop-blur-xl border-white/5 shadow-lg">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <CardTitle className="text-3xl text-primary flex items-center gap-3">
                  <Leaf className="w-8 h-8" />
                  {diagnosis.disease}
                </CardTitle>
                <CardDescription className="text-base text-zinc-400">
                  AI Confidence: {Math.round(diagnosis.confidence * 100)}%
                </CardDescription>
              </div>
              <Badge className={`${severityColors[diagnosis.severity]} border px-4 py-2 text-sm font-medium`}>
                {severityIcons[diagnosis.severity]}
                <span className="ml-2 capitalize">{diagnosis.severity} Severity</span>
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-zinc-300 leading-relaxed">{diagnosis.description}</p>

            <Separator className="bg-white/10" />

            {/* Symptoms */}
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-zinc-100 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-accent" />
                Symptoms
              </h3>
              <ul className="space-y-2">
                {diagnosis.symptoms.map((symptom, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span className="text-zinc-400">{symptom}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Separator className="bg-white/10" />

            {/* Treatment */}
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-zinc-100 flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                Treatment Recommendations
              </h3>
              <Alert className="bg-primary/10 border-primary/20 text-primary">
                <AlertTitle className="text-primary">Action Required</AlertTitle>
                <AlertDescription className="text-primary/80">
                  Follow these steps to treat the affected plants
                </AlertDescription>
              </Alert>
              <ol className="space-y-3">
                {diagnosis.treatment.map((step, index) => (
                  <li key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold">
                      {index + 1}
                    </div>
                    <span className="text-zinc-400 pt-1">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <Separator className="bg-white/10" />

            {/* Prevention */}
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-zinc-100 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary" />
                Prevention Tips
              </h3>
              <ul className="space-y-2 bg-black/20 p-4 rounded-lg border border-white/5">
                {diagnosis.prevention.map((tip, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-zinc-400">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DiagnosisResult;
