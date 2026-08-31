import express from 'express';
import path from 'path';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initialize Gemini client
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('GEMINI_API_KEY is not set. AI features will fallback to smart template engine.');
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// API: Ingest & Analyze Field Intel / Competitor Transcript / Press Release using Gemini
app.post('/api/ci/analyze-intel', async (req, res) => {
  try {
    const { rawText, sourceUrl, sourceTitle, author, forceCompetitorId } = req.body;
    if (!rawText || typeof rawText !== 'string') {
      return res.status(400).json({ error: 'rawText is required.' });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Fallback deterministic analysis
      const fallbackFinding = {
        id: `find-${Date.now()}`,
        competitorId: forceCompetitorId || 'ttd',
        competitorName: forceCompetitorId ? forceCompetitorId.toUpperCase() : 'The Trade Desk',
        date: new Date().toISOString().split('T')[0],
        category: 'Product / AI',
        whatChanged: rawText.length > 120 ? rawText.substring(0, 120) + '...' : rawText,
        whyItMatters: 'Shifts competitive positioning in local programmatic and Connected TV media buying.',
        competitiveImpact: 'High',
        impactDetails: 'May impact sales cycle velocity and feature parity evaluations during active broadcaster RFPs.',
        recommendedAction: 'Sales reps should reiterate Madhive’s "Made for Local" architecture, Fraud-Free Guarantee, and human-guided Creative as a Service.',
        sourceTitle: sourceTitle || 'Competitor Intelligence Signal',
        sourceUrl: sourceUrl || 'https://adexchanger.com',
        severity: 'WATCH',
        pillarTags: ['Made for Local', 'Fraud-Free Guarantee', 'Maverick AI'],
        isGenuinelyNew: true,
        addedBy: author ? 'Field Intel (Slack)' : 'Automated AI Monitor',
        confidenceScore: 92,
        slackAuthor: author,
      };
      return res.json({ finding: fallbackFinding });
    }

    const prompt = `You are the Principal Competitive Intelligence Strategist for Madhive, the premier full-stack omnichannel advertising operating system engineered for local enterprise media companies, broadcasters, and agencies.

You are analyzing the following raw competitive intelligence signal (e.g. news release, earnings transcript snippet, product launch notes, or sales rep field intel from Slack):

--- RAW SIGNAL ---
${rawText}
--- END RAW SIGNAL ---

Madhive's 17 core tracked competitors are:
1. The Trade Desk (ttd)
2. Amazon DSP (amazon)
3. GroundTruth (groundtruth)
4. Ribeye (ribeye)
5. Adcellerant (adcellerant)
6. Digital Remedy / Compulse (digitalremedy)
7. Simpli.fi (simplifi)
8. MNTN (mntn)
9. Nexxen (nexxen)
10. JamLoop (jamloop)
11. StackAdapt (stackadapt)
12. Basis Technologies (basis)
13. Universal Ads (universalads)
14. Locality (locality)
15. tvScientific (tvscientific)
16. Vibe (vibe)
17. Magnite (magnite)

Madhive's "How We Win" Pillars are:
- Made for Local (Can be used for small $5k campaigns, local broadcaster workflow)
- Fraud-Free Guarantee (100% financial indemnity & anti-fraud)
- Pricing & Bidder (Superior clearing prices, fewer fees, 3x fewer line items)
- Pitch-to-Pay Workflow (Enterprise seller tools, proposal generation)
- Maverick AI (Proprietary real-time AI bidding & optimization)
- Unconflicted Scale (Never competes directly against media partners/agencies)
- Attribution & Data (Inscape linear TV overlap, Polk Auto, foot-traffic)
- Creative as a Service (Human creative experts + AI speed)

Parse this signal and return a strictly structured JSON object according to the schema. Surface what is genuinely NEW, the strategic impact on Madhive, actionable sales/product guidance, and tag severity as CRITICAL, WATCH, or FYI.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            competitorId: {
              type: Type.STRING,
              description: 'One of the 17 competitor IDs: ttd, amazon, groundtruth, ribeye, adcellerant, digitalremedy, simplifi, mntn, nexxen, jamloop, stackadapt, basis, universalads, locality, tvscientific, vibe, magnite',
            },
            competitorName: { type: Type.STRING },
            date: { type: Type.STRING, description: 'YYYY-MM-DD format (today or date referenced)' },
            category: {
              type: Type.STRING,
              description: 'Product / AI, Pricing & Commercial, M&A / Partnerships, Go-to-Market, Leadership & Talent, Supply & Inventory, or Attribution & Measurement',
            },
            whatChanged: { type: Type.STRING, description: 'Clear, concise 1-2 sentence statement of what actually changed' },
            whyItMatters: { type: Type.STRING, description: 'Why this development matters to Madhive, our clients, and the market' },
            competitiveImpact: { type: Type.STRING, description: 'Critical, High, Medium, or Low' },
            impactDetails: { type: Type.STRING, description: 'Detailed breakdown of impact on sales pipeline or product roadmap' },
            recommendedAction: { type: Type.STRING, description: 'Direct actionable guidance for sales reps and product teams' },
            severity: { type: Type.STRING, description: 'CRITICAL, WATCH, or FYI' },
            pillarTags: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Array of applicable Madhive pillars from: Made for Local, Fraud-Free Guarantee, Pricing & Bidder, Pitch-to-Pay Workflow, Maverick AI, Unconflicted Scale, Attribution & Data, Creative as a Service',
            },
            confidenceScore: { type: Type.INTEGER, description: 'Confidence score between 80 and 100' },
          },
          required: [
            'competitorId',
            'competitorName',
            'date',
            'category',
            'whatChanged',
            'whyItMatters',
            'competitiveImpact',
            'recommendedAction',
            'severity',
            'pillarTags',
          ],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    const finding = {
      id: `find-${Date.now()}`,
      competitorId: parsed.competitorId || forceCompetitorId || 'ttd',
      competitorName: parsed.competitorName || 'Competitor',
      date: parsed.date || new Date().toISOString().split('T')[0],
      category: parsed.category || 'Product / AI',
      whatChanged: parsed.whatChanged || rawText.substring(0, 100),
      whyItMatters: parsed.whyItMatters || 'Strategic competitive shift.',
      competitiveImpact: parsed.competitiveImpact || 'High',
      impactDetails: parsed.impactDetails || 'Requires monitoring in active deals.',
      recommendedAction: parsed.recommendedAction || 'Reinforce Madhive competitive advantages.',
      sourceTitle: sourceTitle || 'Field Intelligence Submission',
      sourceUrl: sourceUrl || 'https://madhive.com/ci-hub',
      severity: parsed.severity || 'WATCH',
      pillarTags: parsed.pillarTags && parsed.pillarTags.length > 0 ? parsed.pillarTags : ['Made for Local', 'Maverick AI'],
      isGenuinelyNew: true,
      addedBy: author ? 'Field Intel (Slack)' : 'Automated AI Monitor',
      confidenceScore: parsed.confidenceScore || 95,
      slackAuthor: author,
      bookmarked: parsed.severity === 'CRITICAL',
    };

    return res.json({ finding });
  } catch (error: any) {
    console.error('Error in /api/ci/analyze-intel:', error);
    res.status(500).json({ error: error.message || 'Failed to analyze intelligence signal.' });
  }
});

// API: Generate Custom Sales Battle Plan using Gemini
app.post('/api/ci/generate-battle-plan', async (req, res) => {
  try {
    const { competitorId, competitorName, prospectVertical, dealType, specificObjection } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        battlePlan: {
          executiveSummary: `Battle Strategy against ${competitorName} for ${prospectVertical || 'Local Media'}.`,
          killPillars: [
            'Lead with Madhive Fraud-Free Guarantee and financial indemnity.',
            'Highlight our 3x fewer line items and native $5k campaign threshold.',
            'Expose competitor weaknesses using the tailored landmine discovery question.',
          ],
          discoveryLandmines: [
            `Ask them how they handle cross-screen TV overlap without Inscape linear integrations.`,
          ],
          counterScript: `When ${competitorName} claims superior scale, counter by demonstrating our localized bidder clearing efficiency and unconflicted partner model.`,
        },
      });
    }

    const prompt = `You are the Chief Strategy Officer at Madhive.
Generate a high-impact, custom Sales Battle Plan for a Madhive sales rep pitching against ${competitorName} (${competitorId}).

Deal Context:
- Prospect Vertical: ${prospectVertical || 'Regional Broadcast / Local Agency'}
- Deal Type: ${dealType || 'Enterprise Platform RFP / Replacement'}
- Specific Objection or Competitor Claim: ${specificObjection || 'Competitor claims higher brand reach or lower cost.'}

Include:
1. Executive Summary & Win Angle
2. Top 3 "How We Win" Kill Pillars with concrete talk tracks
3. Piercing Discovery Landmine questions to ask the prospect to expose ${competitorName}'s fatal flaws
4. Direct Counter-Punch script responding to the specific objection
5. 60-Second Closing Pitch Elevator Track.

Respond with pure JSON matching the schema.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            executiveSummary: { type: Type.STRING },
            winAngle: { type: Type.STRING },
            killPillars: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  pillar: { type: Type.STRING },
                  talkTrack: { type: Type.STRING },
                },
                required: ['pillar', 'talkTrack'],
              },
            },
            discoveryLandmines: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  whyItExposesThem: { type: Type.STRING },
                  followUpTrap: { type: Type.STRING },
                },
                required: ['question', 'whyItExposesThem', 'followUpTrap'],
              },
            },
            counterScript: { type: Type.STRING },
            closingElevatorPitch: { type: Type.STRING },
          },
          required: [
            'executiveSummary',
            'winAngle',
            'killPillars',
            'discoveryLandmines',
            'counterScript',
            'closingElevatorPitch',
          ],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json({ battlePlan: parsed });
  } catch (error: any) {
    console.error('Error in /api/ci/generate-battle-plan:', error);
    res.status(500).json({ error: error.message || 'Failed to generate battle plan.' });
  }
});

// API: Vertical Battleground Protocol - Deep-Dive Vertical Move Analyzer
app.post('/api/ci/analyze-vertical-threat', async (req, res) => {
  try {
    const { vertical, competitorName, newCapability, dealContext } = req.body;
    if (!newCapability) {
      return res.status(400).json({ error: 'newCapability description is required.' });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Fallback deterministic response
      return res.json({
        threatAnalysis: {
          vertical: vertical || 'Franchise / Multi-Location',
          competitorName: competitorName || 'Competitor',
          newCapability: newCapability,
          pdfWeaknessExploited: `Attempts to paper over their lack of native local broadcaster workflow and non-CTV legacy roots by marketing a vertical bolt-on.`,
          theThreat: `Challenges Madhive's standard pitch if the client believes this generic DSP bolt-on satisfies their sector-specific requirements.`,
          madhiveCounterMove: `Frame our response around Madhive's true "Local DNA": sub-DMA geo-fencing, Inscape linear ACR overlap, turnkey pitch-to-pay workflow, and 100% financial fraud indemnity.`,
          tag: 'CRITICAL',
          keywords: ['Franchise', 'Local Attribution', 'Multi-unit'],
          localDnaMoat: 'Sub-DMA Living Room CTV Native Bidding & Turnkey Station Enablement',
          repTalkTrackSnippet: `"${competitorName}'s vertical tool is an operational wrapper on top of a generic national DSP. Madhive was engineered from the ground up for local media with 3x fewer line items and verified linear TV deduplication."`
        }
      });
    }

    const prompt = `You are the Chief Competitive Strategist for Madhive executing the "Vertical Battleground Protocol".
Analyze the following vertical-specific move by an adtech competitor across one of our core sectors: Political, Franchise/Multi-location, Automotive, or Retail Media.

--- INPUT ---
Sector/Vertical: ${vertical || 'Auto/Political/Franchise/Retail'}
Competitor: ${competitorName || 'Adtech Competitor'}
New Capability / Move: ${newCapability}
Deal Context: ${dealContext || 'General market rollout'}
---

Analysis Logic Mandates:
1. Identify the Vertical Move: Accurately summarize the tool/capability.
2. Cross-Reference PDF Weakness: Does this new vertical tool fix a weakness from the Madhive 2026 Competitive Deck? (e.g., Does Simpli.fi's attribution fix their 'not CTV-first' gap? Does TTD's auto tool fix their $20k+ minimums and multi-line bloat? Does StackAdapt's political desk fix their lack of local station inventory?).
3. The Threat: Why does this hurt our "How We Win" pillars?
4. The "Local DNA" Counter: Frame the Recommended Action around why Madhive's "Local DNA" (sub-DMA geo-fencing, Inscape linear ACR overlap, pitch-to-pay broadcast integrations, 100% fraud-free guarantee, $5k minimums, 3x fewer line items) beats a generic platform's "Vertical Bolt-on".
5. Tag: CRITICAL or WATCH.
6. Keywords: Include relevant filter keywords from ("Midterms", "Candidate", "Franchise", "Multi-unit", "Polk", "Tier 3 Auto", "QSR", "Local Attribution", etc.).

Return pure JSON matching the schema.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            vertical: { type: Type.STRING, description: 'Political, Franchise / Multi-Location, Automotive, or Retail Media' },
            competitorName: { type: Type.STRING },
            newCapability: { type: Type.STRING },
            pdfWeaknessExploited: { type: Type.STRING, description: 'Cross-reference against 2026 deck weaknesses' },
            theThreat: { type: Type.STRING, description: 'Why this hurts our How We Win' },
            madhiveCounterMove: { type: Type.STRING, description: 'Specific talk-track for a rep anchoring on Local DNA' },
            tag: { type: Type.STRING, description: 'CRITICAL or WATCH' },
            keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
            localDnaMoat: { type: Type.STRING },
            repTalkTrackSnippet: { type: Type.STRING, description: 'Quoted 2-3 sentence verbatim script for sales rep' },
          },
          required: [
            'vertical',
            'competitorName',
            'newCapability',
            'pdfWeaknessExploited',
            'theThreat',
            'madhiveCounterMove',
            'tag',
            'keywords',
            'localDnaMoat',
            'repTalkTrackSnippet'
          ],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json({ threatAnalysis: parsed });
  } catch (error: any) {
    console.error('Error in /api/ci/analyze-vertical-threat:', error);
    res.status(500).json({ error: error.message || 'Failed to analyze vertical threat.' });
  }
});

// API: Continuous Monitor Simulation Scan
app.post('/api/ci/simulate-scan', async (req, res) => {
  try {
    const ai = getGeminiClient();
    const candidateCompetitors = ['groundtruth', 'mntn', 'locality', 'ttd', 'digitalremedy', 'ribeye', 'simplifi', 'tvscientific', 'magnite', 'amazon'];
    const randomComp = candidateCompetitors[Math.floor(Math.random() * candidateCompetitors.length)];

    if (!ai) {
      return res.json({
        foundNew: true,
        finding: {
          id: `find-${Date.now()}`,
          competitorId: randomComp,
          competitorName: randomComp.toUpperCase(),
          date: new Date().toISOString().split('T')[0],
          category: 'Product / AI',
          whatChanged: `New live telemetry detected: ${randomComp} updated product documentation and pricing thresholds.`,
          whyItMatters: 'Shifts competitive parity in regional digital video pitches.',
          competitiveImpact: 'Medium',
          recommendedAction: 'Verify battlecard counter-arguments and refresh landmine questions.',
          sourceTitle: 'Live AI Web Scanner',
          sourceUrl: 'https://adweek.com/programmatic',
          severity: 'WATCH',
          pillarTags: ['Made for Local', 'Maverick AI'],
          isGenuinelyNew: true,
          addedBy: 'Automated AI Monitor',
          confidenceScore: 94,
        },
      });
    }

    const prompt = `Simulate a real-time automated competitive intelligence scanner output for Madhive monitoring adtech competitor: ${randomComp}.
Generate a genuinely fresh, plausible 2026 industry finding (e.g. an AI feature release, pricing tier shift, executive move, or broadcaster partnership) that impacts Connected TV, local advertising, or DSP workflows.
Adhere strictly to JSON format.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            competitorId: { type: Type.STRING },
            competitorName: { type: Type.STRING },
            date: { type: Type.STRING },
            category: { type: Type.STRING },
            whatChanged: { type: Type.STRING },
            whyItMatters: { type: Type.STRING },
            competitiveImpact: { type: Type.STRING },
            impactDetails: { type: Type.STRING },
            recommendedAction: { type: Type.STRING },
            severity: { type: Type.STRING },
            pillarTags: { type: Type.ARRAY, items: { type: Type.STRING } },
            sourceTitle: { type: Type.STRING },
            sourceUrl: { type: Type.STRING },
            confidenceScore: { type: Type.INTEGER },
          },
          required: [
            'competitorId',
            'competitorName',
            'date',
            'category',
            'whatChanged',
            'whyItMatters',
            'competitiveImpact',
            'recommendedAction',
            'severity',
            'pillarTags',
            'sourceTitle',
            'sourceUrl',
          ],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    const finding = {
      ...parsed,
      id: `find-${Date.now()}`,
      isGenuinelyNew: true,
      addedBy: 'Automated AI Monitor',
    };

    return res.json({ foundNew: true, finding });
  } catch (error: any) {
    console.error('Error in /api/ci/simulate-scan:', error);
    res.status(500).json({ error: error.message });
  }
});

// Vite middleware setup
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Madhive CI Hub Server running on http://localhost:${PORT}`);
  });
}

startServer();
