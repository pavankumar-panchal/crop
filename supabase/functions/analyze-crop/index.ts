import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.7.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { image } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");

    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    console.log("Analyzing crop image with AI...");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          {
            role: "system",
            content: `You are an expert agricultural pathologist specializing in plant disease diagnosis. 
            Analyze the provided crop image and provide a detailed diagnosis in JSON format with the following structure:
            {
              "disease": "Disease name",
              "confidence": 0.95,
              "severity": "low|medium|high",
              "description": "Detailed description of the disease",
              "symptoms": ["symptom1", "symptom2", "symptom3"],
              "treatment": ["step1", "step2", "step3"],
              "prevention": ["tip1", "tip2", "tip3"]
            }
            
            Be specific and provide actionable recommendations. If the image is unclear or not a crop, explain that politely.`,
          },
          {
            role: "user",
            content: [
              {
                type: "text",
                text: "Please analyze this crop image and identify any diseases or issues.",
              },
              {
                type: "image_url",
                image_url: {
                  url: image,
                },
              },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI API error:", response.status, errorText);
      throw new Error(`AI analysis failed: ${response.status}`);
    }

    const data = await response.json();
    console.log("AI response received");

    const content = data.choices?.[0]?.message?.content;
    
    if (!content) {
      throw new Error("No response from AI");
    }

    // Parse the JSON response from the AI
    let diagnosis;
    try {
      // Extract JSON from markdown code blocks if present
      const jsonMatch = content.match(/```json\n([\s\S]*?)\n```/) || content.match(/```\n([\s\S]*?)\n```/);
      const jsonString = jsonMatch ? jsonMatch[1] : content;
      diagnosis = JSON.parse(jsonString);
    } catch (parseError) {
      console.error("Failed to parse AI response:", content);
      // Fallback response if parsing fails
      diagnosis = {
        disease: "Analysis Complete",
        confidence: 0.75,
        severity: "medium",
        description: content.substring(0, 200),
        symptoms: ["Please review the full analysis"],
        treatment: ["Consult with a local agricultural expert for detailed treatment"],
        prevention: ["Regular monitoring of crops", "Maintain proper plant spacing"],
      };
    }

    // Upload image to storage
    let imageUrl = "";
    try {
      // Convert base64 to blob
      const base64Data = image.split(',')[1];
      const binaryData = Uint8Array.from(atob(base64Data), c => c.charCodeAt(0));
      
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.jpg`;
      
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('crop-images')
        .upload(fileName, binaryData, {
          contentType: 'image/jpeg',
          upsert: false
        });

      if (uploadError) {
        console.error("Storage upload error:", uploadError);
      } else {
        const { data: { publicUrl } } = supabase.storage
          .from('crop-images')
          .getPublicUrl(fileName);
        imageUrl = publicUrl;
        console.log("Image uploaded successfully:", imageUrl);
      }
    } catch (storageError) {
      console.error("Error uploading to storage:", storageError);
    }

    // Save diagnosis to database
    try {
      const { error: dbError } = await supabase
        .from('diagnoses')
        .insert({
          image_url: imageUrl || 'failed_to_upload',
          disease: diagnosis.disease,
          confidence: diagnosis.confidence,
          severity: diagnosis.severity,
          description: diagnosis.description,
          symptoms: diagnosis.symptoms,
          treatment: diagnosis.treatment,
          prevention: diagnosis.prevention,
        });

      if (dbError) {
        console.error("Database insert error:", dbError);
      } else {
        console.log("Diagnosis saved to database");
      }
    } catch (dbError) {
      console.error("Error saving to database:", dbError);
    }

    return new Response(
      JSON.stringify({ diagnosis, imageUrl }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error in analyze-crop function:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
