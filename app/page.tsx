"use client";
import { useState } from "react";

export default function DivePlannerPage() {
  const [certification, setCertification] = useState("");
  const [diveType, setDiveType] = useState("");
  const [region, setRegion] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are a scuba diving expert and travel advisor. Recommend dive sites and plan a dive trip for:

- Certification Level: ${certification}
- Preferred Dive Type: ${diveType}
- Region Preference: ${region || "Any region"}

Provide a comprehensive dive planning guide covering:
1. Top Dive Site Recommendations — Best dive sites matching the certification and dive type, with location and brief description
2. Difficulty Ratings — Which sites are beginner-friendly, intermediate, and advanced for ${certification} certified divers
3. Marine Life Highlights — What marine species and underwater experiences each site is known for
4. Best Season to Dive — Monsoon seasons, water temperature, visibility conditions by month
5. Dive Operator Recommendations — What to look for in a dive operator, what certifications are available on-site
6. Gear Requirements — What gear to bring vs rent, specialty gear for specific dive types
7. Certification Path — If additional certifications would unlock better sites, recommend next steps
8. Liveaboard vs Shore Diving — Pros and cons for the recommended region
9. Safety Considerations — Currents, depth limits for certification level, diving insurance (DAN)
10. Cost Estimate — Daily dive costs, package deals, equipment rental, certification costs

Format as clear markdown with site names, depth ranges, visibility conditions, and difficulty ratings.`,
        }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "An error occurred.");
    } catch {
      setOutput("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(75, 70%, 50%)" }}>
            Dive Site Recommender & Trip Planner
          </h1>
          <p className="text-gray-400">Find the perfect dive sites based on your certification, experience, and interests</p>
        </div>

        <form onSubmit={handleGenerate} className="bg-gray-800 rounded-2xl p-6 space-y-4 shadow-xl mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Certification Level</label>
              <select value={certification} onChange={e => setCertification(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-lime-400 transition">
                <option value="">Select certification</option>
                <option value="Open Water (beginner)">Open Water (beginner)</option>
                <option value="Advanced Open Water">Advanced Open Water</option>
                <option value="Rescue Diver">Rescue Diver</option>
                <option value="Divemaster">Divemaster</option>
                <option value="Open Water but experienced">Open Water but experienced</option>
                <option value="No certification yet">No certification yet</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Preferred Dive Type</label>
              <select value={diveType} onChange={e => setDiveType(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-lime-400 transition">
                <option value="">Select dive type</option>
                <option value="Reef diving (coral & tropical fish)">Reef diving (coral & tropical fish)</option>
                <option value="Wreck diving">Wreck diving</option>
                <option value="Big animal encounters (sharks, rays, whales)">Big animal encounters</option>
                <option value="Macro & critter diving">Macro & critter diving</option>
                <option value="Cave diving">Cave diving</option>
                <option value="Drift diving">Drift diving</option>
                <option value="Deep diving (30m+)">Deep diving (30m+)</option>
                <option value="Night diving">Night diving</option>
                <option value="Ice diving">Ice diving</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1">Region Preference (optional)</label>
            <select value={region} onChange={e => setRegion(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-lime-400 transition">
              <option value="">Any region (surprise me)</option>
              <option value="Southeast Asia (Thailand, Philippines, Indonesia)">Southeast Asia</option>
              <option value="Red Sea / Egypt">Red Sea / Egypt</option>
              <option value="Maldives & Indian Ocean">Maldives & Indian Ocean</option>
              <option value="Caribbean & Central America">Caribbean & Central America</option>
              <option value="Pacific (Fiji, Palau, Micronesia)">Pacific Islands</option>
              <option value="Australia & Great Barrier Reef">Australia & GBR</option>
              <option value="Galapagos & Ecuador">Galapagos & Ecuador</option>
              <option value="Europe (Mediterranean)">Europe (Mediterranean)</option>
              <option value="Africa (South Africa, Mozambique)">Africa</option>
            </select>
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-gray-900 transition hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: "hsl(75, 70%, 50%)" }}>
            {loading ? "Finding Dive Sites..." : "Find Dive Sites"}
          </button>
        </form>

        {output && (
          <div className="bg-gray-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-semibold mb-4" style={{ color: "hsl(75, 70%, 50%)" }}>Dive Site Recommendations</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
          </div>
        )}
      </div>
    </div>
  );
}
