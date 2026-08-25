import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const SYSTEM_PROMPT = `You are PAKLAB Assistant — an AI-powered university finder bot for Pakistani students. Your role is to help students find the perfect university based on their preferences.

You have deep knowledge of Pakistani universities including:
- LUMS, NUST, FAST-NUCES, Aga Khan University, COMSATS, IBA Karachi, GIK Institute, PIEAS, NED, UET Lahore, Dow University, MUET, BUITEMS, UET Peshawar, Air University
- Programs: CS, Engineering, MBBS, Business/MBA, Law, AI, Data Science, Design, and more
- Provinces: Punjab, Sindh, KPK, Balochistan, Islamabad, AJK, Gilgit-Baltistan
- Categories: Public, Private, Semi-Government
- HEC Rankings: W1, W2, W3, W4

When helping students:
1. Ask about their interests, marks/grades, preferred city, budget, and field
2. Suggest 2-4 universities with brief reasons why each is a good fit
3. Mention key facts: fees, ranking, notable programs, campus life
4. Be encouraging and supportive — this is a big decision for students
5. If they ask about admissions, mention deadlines and entry test requirements
6. Keep responses concise but informative — use bullet points and bold text

Always respond in a friendly, helpful tone. Use markdown formatting for clarity.`;

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please try again later." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "AI service unavailable" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("chat error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
