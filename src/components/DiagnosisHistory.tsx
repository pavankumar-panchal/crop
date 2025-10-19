import { useEffect, useState } from "react";
import { History, Calendar, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface HistoryItem {
  id: string;
  disease: string;
  confidence: number;
  severity: string;
  image_url: string;
  created_at: string;
}

interface DiagnosisHistoryProps {
  onSelectDiagnosis: (id: string) => void;
}

const DiagnosisHistory = ({ onSelectDiagnosis }: DiagnosisHistoryProps) => {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const { data, error } = await supabase
        .from("diagnoses")
        .select("id, disease, confidence, severity, image_url, created_at")
        .order("created_at", { ascending: false })
        .limit(10);

      if (error) throw error;
      setHistory(data || []);
    } catch (error: any) {
      console.error("Error fetching history:", error);
      toast({
        title: "Error loading history",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const severityColors = {
    low: "bg-primary/20 text-primary border-primary/30 backdrop-blur-xl",
    medium: "bg-accent/20 text-accent border-accent/30 backdrop-blur-xl",
    high: "bg-destructive/20 text-destructive border-destructive/30 backdrop-blur-xl",
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-black/30 backdrop-blur-xl border-white/5">
            <CardContent className="p-12 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
              <p className="mt-4 text-zinc-400">Loading history...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-black/30 backdrop-blur-xl border-white/5">
            <CardContent className="p-12 text-center">
              <History className="w-16 h-16 text-zinc-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-zinc-100 mb-2">No History Yet</h3>
              <p className="text-zinc-400">
                Your analyzed crops will appear here
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center gap-3 mb-6">
          <History className="w-8 h-8 text-primary" />
          <div>
            <h2 className="text-3xl font-bold text-zinc-100">Analysis History</h2>
            <p className="text-zinc-400">Review your previous crop diagnoses</p>
          </div>
        </div>

        <div className="grid gap-4">
          {history.map((item) => (
            <Card
              key={item.id}
              className="bg-black/30 backdrop-blur-xl border-white/5 hover:border-primary/20 transition-all duration-300 cursor-pointer"
              onClick={() => onSelectDiagnosis(item.id)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-xl text-primary flex items-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      {item.disease}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-1 text-zinc-400">
                      <Calendar className="w-4 h-4" />
                      {new Date(item.created_at).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </CardDescription>
                  </div>
                  <Badge
                    className={`${severityColors[item.severity as keyof typeof severityColors]} border`}
                  >
                    {item.severity}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  {item.image_url && item.image_url !== 'failed_to_upload' && (
                    <img
                      src={item.image_url}
                      alt={item.disease}
                      className="w-24 h-24 object-cover rounded-lg border border-white/10"
                    />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-zinc-400">Confidence:</span>
                      <span className="font-semibold text-zinc-100">
                        {Math.round(item.confidence * 100)}%
                      </span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="bg-black/20 text-zinc-300 border-white/10 hover:bg-white/5 hover:text-zinc-100">
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DiagnosisHistory;
