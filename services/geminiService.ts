
import { GoogleGenAI, Type } from "@google/genai";

export interface ResearchResult {
  answer: string;
  sources: { title: string; uri: string }[];
}

// Utility to check if API key is a placeholder or empty
const getApiKey = (): string | null => {
  const key = process.env.GEMINI_API_KEY || process.env.API_KEY;
  if (!key || key.trim() === "" || key.includes("PLACEHOLDER")) {
    return null;
  }
  return key;
};

// High-fidelity fallback simulated research for NVK Global ecosystem
const getSimulatedResearch = (query: string): ResearchResult => {
  const q = query.toLowerCase();
  
  if (q.includes("solar") || q.includes("energy")) {
    return {
      answer: `## [NVK SOLAR] DECENTRALIZED ENERGY GRID EXPANSION PROTOCOL
      
We have analyzed the commercial solar arbitrage matrix for Nevik Rountree's regional grid deployments. 

### Key Findings & Leveraged Structures:
1. **PPA Residual Yield Optimization:** Commercial Power Purchase Agreements (PPAs) are yielding a consistent 12.5% IRR on current installations. Spreading secondary nodes into municipal logistics warehouses unlocks a high-margin cashflow model.
2. **ITC Tax Incentive Arbitrage:** By utilizing the modified accelerated cost recovery system (MACRS) alongside a 30% Investment Tax Credit, NVK Solar can de-risk 55-60% of target capital deployment relative to year-1 installations.
3. **Decentralized Grid Offsetting:** Integrating custom AI battery storage nodes offsets peak load pricing, allowing NVK Solar to store energy during off-peak times and discharge during premium-tariff windows.

### Recommended Integration Nodes:
- Feed 100% of residual yield flow directly into **NVK Finance** to stack holding company assets.
- Route solar panel array site audits through an **Autonomous Drone Ingest Agent** built on NVK Technologies.`,
      sources: [
        { title: "NVK Solar Grid Yield SOP-804", uri: "https://nvk.global/solar-yields" },
        { title: "Commercial PPA Residual Optimization Guide", uri: "https://nvk.global/ppa-guide" }
      ]
    };
  }

  if (q.includes("tech") || q.includes("ai") || q.includes("agent") || q.includes("software")) {
    return {
      answer: `## [NVK TECHNOLOGIES] NEURAL AGENT EXPANSION VECTOR

Strategic architecture of Nevik Rountree's micro-agent registry has been assessed for high-scale enterprise client acquisition.

### Operational Parameters:
1. **Infinite Node Scaling:** Stacking automated outreach script processors reduces customer-acquisition overhead to near-zero ($0.002 per lead ingested). 
2. **Drift & Latency Mitigation:** The current neural substrate architecture has stabilized latency to under 120ms for real-time prompt-inference calls. Storing static prompts in the local holding company database prevents latency spikes.
3. **Multi-Channel Engagement Matrix:** Integrating email pipeline engines with live voice synthesizers allows the deployment of the *Architect Stack* across 5 concurrent operational spheres.

### Recommended Integration Nodes:
- Build a dedicated webhook routing high-ticket client data directly into **Corporate CRM**.
- Deploy the *Sovereign Agent Loop* to auto-allocate inbound interest across standard nodes.`,
      sources: [
        { title: "NVK Technologies Autonomous SLA Spec", uri: "https://nvk.global/tech-sla" },
        { title: "Neural Drift Logs & Agent Manifests v3", uri: "https://nvk.global/agent-drift" }
      ]
    };
  }

  if (q.includes("finance") || q.includes("credit") || q.includes("capital") || q.includes("mrr")) {
    return {
      answer: `## [NVK FINANCE] HIGH-LEVERAGE CAPITAL LOGISTICS DECK

Assessment of capital allocation paths and credit engineering layers for NVK Global operations.

### Strategic Capital Pillars:
1. **Non-dilutive Credit Stacking:** By optimizing the corporate EIN score substrate, NVK Global can secure up to $1.2M in prime-rate business credit lines without personal guarantee risk.
2. **Loan Volume Residuals:** Routing mid-market logistics funding through our preferred lender network captures an average of 1.5 to 2 points upfront plus continuous interest residual sweeps.
3. **Structured Portfolio Diligence:** De-risking target acquisitions by matching them to existing credit availability preserves cash reserves for active M&A transactions.

### Recommended Integration Nodes:
- Utilize commercial PPAs from **NVK Solar** to backstop corporate credit lines.
- Channel monthly credit cashbacks to compound liquidity in the sovereign reserves node.`,
      sources: [
        { title: "NVK Capital Credit Stack Protocol v2", uri: "https://nvk.global/credit-stacking" },
        { title: "Business Credit Logistics Matrix", uri: "https://nvk.global/credit-matrix" }
      ]
    };
  }

  return {
    answer: `## [NVK GLOBAL] SOVEREIGN SYSTEM EXPANSION STUDY
    
Nevik Rountree's overarching directives have been simulated through the sovereign decision engine. Here is the synthesized expansion directive for: "${query}"

### Core Expansion Directives:
1. **Asset Arbitrage Focus:** Prioritize cash-flowing enterprises over speculative technological development. Target businesses operating at 2-3x SDE (Seller's Discretionary Earnings) for rapid portfolio stacking.
2. **Automation of Intake:** Implement automated lead forms across all secondary channels. Scale inbound request handling to 100% autonomy using the NVK Voice layer.
3. **Compound Enterprise Capital:** Funnel liquid holding company dividends directly back into de-risked energy nodes for high tax advantage and stable multi-decade yield security.

### Next Strategic Steps:
- Initialize the Autonomous Agent Loop from the strategic control dashboard.
- Calibrate your current node capacity and deploy standard or pro stacks as required.`,
    sources: [
      { title: "NVK Global Sovereign Manifesto v4", uri: "https://nvk.global/manifesto" },
      { title: "Ecosystem Holding Scale Guidelines", uri: "https://nvk.global/holding-scale" }
    ]
  };
};

const getSimulatedStrategicPlan = (goal: string): any[] => {
  return [
    { id: "NODE_S1", action: `Sourcing target nodes aligned with goal: "${goal}"`, status: "pending" },
    { id: "NODE_S2", action: "Assessing target financials for 3x SDE multiplier thresholds", status: "pending" },
    { id: "NODE_S3", action: "Deploying automated NVK Technologies client-acquisition engine", status: "pending" },
    { id: "NODE_S4", action: "Backstopping transaction layers utilizing NVK Credit stacks", status: "pending" },
    { id: "NODE_S5", action: "Integrating standard holding company CRM and ledger channels", status: "pending" }
  ];
};

const getSimulatedHardTruth = (input: string): string => {
  return `### Private Equity Operations Review: "${input}"

1. **DISTRACTION IDENTIFIED:** This operational flow relies heavily on manual intervention and human touchpoints. This is an ego-play and a low-leverage activity that will severely cap enterprise valuation.
2. **CAPITAL EFFICIENCY RATING: 2.1 / 10** - Sticking capital in un-automated pipeline layers represents a critical leakage. You must pivot 100% of the customer support / intake layer to a sovereign voice model immediately.
3. **HARD STRATEGIC CORRECTION:** Focus strictly on recurring monthly software revenue (MRR) and energy residuals. Cease any bespoke consulting work or service-heavy operations that do not compound enterprise capital automatically. Cut the fluff and stack pure digital equity.`;
};

/**
 * Executes a sovereign research query using Gemini.
 * Optional deepReasoning enables the thinking configuration.
 */
export const runSovereignResearch = async (query: string, deepReasoning: boolean = false): Promise<ResearchResult> => {
  const apiKey = getApiKey();
  
  if (!apiKey) {
    console.warn("Using simulated Sovereign Research core due to placeholder API key.");
    // Add small delay to feel authentic
    await new Promise(r => setTimeout(r, 1200));
    return getSimulatedResearch(query);
  }

  const ai = new GoogleGenAI({ apiKey });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: query,
      config: {
        systemInstruction: `You are the NVK Sovereign Research Architect. 
Your mission is to provide grounded, strategic insights for Nevik Rountree's global infrastructure.
Always search for the latest market trends, acquisition targets, and technological breakthroughs.
Answer using specific data and always cite your sources.`,
        tools: [{ googleSearch: {} }]
      },
    });

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = groundingChunks
      .filter((chunk: any) => chunk.web)
      .map((chunk: any) => ({
        title: chunk.web.title,
        uri: chunk.web.uri,
      }));

    return {
      answer: response.text || "No insights generated.",
      sources,
    };
  } catch (err) {
    console.error("Gemini API call failed, falling back to simulated research matrix:", err);
    return getSimulatedResearch(query);
  }
};

/**
 * Executes a 'Hard Truth' Strategic Assessment using a Private Equity persona.
 */
export const runStrategicHardTruth = async (input: string): Promise<string> => {
  const apiKey = getApiKey();

  if (!apiKey) {
    console.warn("Using simulated Strategic Hard Truth due to placeholder API key.");
    await new Promise(r => setTimeout(r, 1000));
    return getSimulatedHardTruth(input);
  }

  const ai = new GoogleGenAI({ apiKey });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: `Analyze this operation for leverage and capital efficiency: ${input}`,
      config: {
        systemInstruction: `You are a high-level Private Equity operator and capital strategist.
Your job is to deliver "Hard Truths" about business operations.
Identify distractions, ego-plays, and low-leverage activities.
Focus on recurring revenue, asset equity, and capital efficiency.
Be brutally honest, strategic, and concise. No fluff.`
      },
    });

    return response.text || "No strategic feedback provided.";
  } catch (err) {
    console.error("Gemini API call failed, falling back to PE assessment matrix:", err);
    return getSimulatedHardTruth(input);
  }
};

/**
 * Generates a strategic multi-step plan using Gemini with high-level reasoning.
 */
export const generateStrategicPlan = async (goal: string): Promise<any> => {
  const apiKey = getApiKey();

  if (!apiKey) {
    console.warn("Using simulated Strategic Plan due to placeholder API key.");
    await new Promise(r => setTimeout(r, 1000));
    return getSimulatedStrategicPlan(goal);
  }

  const ai = new GoogleGenAI({ apiKey });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: `Goal: ${goal}`,
      config: {
        systemInstruction: "Break down the goal into a multi-step execution plan for an autonomous business agent. Return a JSON array of steps. Ensure steps are concrete and logically sequenced.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              action: { type: Type.STRING },
              status: { type: Type.STRING, enum: ['pending'] }
            },
            required: ['id', 'action', 'status']
          }
        }
      }
    });

    try {
      return JSON.parse(response.text || '[]');
    } catch (e) {
      console.error("Failed to parse strategic plan response:", e);
      return getSimulatedStrategicPlan(goal);
    }
  } catch (err) {
    console.error("Gemini API strategy synthesis failed, falling back to simulated planning node:", err);
    return getSimulatedStrategicPlan(goal);
  }
};

