"use client";

import React, { useState, useEffect } from "react";
import { 
  BookOpen, 
  Trash2, 
  Search, 
  Sparkles, 
  FolderPlus, 
  Compass, 
  BookMarked,
  BrainCircuit,
  Info,
  ArrowRight,
  Award,
  Globe,
  Star,
  ArrowLeft
} from "lucide-react";
import { topicsData, conceptDictionary } from "./topicsData";

// Interface Definitions
interface FlashCard {
  title: string;
  content: string;
}

interface Keyword {
  term: string;
  meaning: string;
  simpleExplanation: string;
  example: string;
  relatedConcepts?: string[];
  parents?: string[];
  children?: string[];
}

interface SavedArticle {
  id: string;
  title: string;
  date: string;
  source: string;
  language: string;
  readingTime: string;
  cards: FlashCard[];
  keywords: Keyword[];
  rawText?: string;
}


interface RelatedArticle {
  headline: string;
  source: string;
  date: string;
  shortDescription: string;
  readingTime: string;
  fullText: string;
}

// Concept memory structure for trackers
interface ConceptMemoryItem {
  term: string;
  frequency: number;
  lastSeen: string;
  articles: string[];
}

interface GraphNode {
  id: string;
  label: string;
  category: string;
  x: number;
  y: number;
  parentId?: string;
  expanded: boolean;
  visible: boolean;
  size: number;
}

// Preseeded articles from sources for Related Articles Engine
const preseededSourceArticles: Record<string, Record<string, RelatedArticle[]>> = {
  "Artificial Intelligence": {
    "Economic Times": [
      {
        headline: "India's Tech Sovereignty Strategy for Local AI Clusters",
        source: "Economic Times",
        date: "June 18, 2026",
        shortDescription: "The IT ministry outlines a comprehensive plan to fund high-performance GPU hardware nodes and local foundation model training to reduce foreign dependencies.",
        readingTime: "4 min read",
        fullText: "India is accelerating its strategic AI Sovereignty roadmap. The Ministry of Electronics and IT announced dedicated subsidies for startups developing native LLMs. With GPU availability tightening globally, the government is setting up national high-compute clusters. Industry leaders welcome the structural push, noting that local hosting ensures total control over data safety and sovereignty."
      },
      {
        headline: "AIBots Set to Dominate Domestic Fintech Sector",
        source: "Economic Times",
        date: "June 12, 2026",
        shortDescription: "Financial institutions deploy advanced transformer-based LLMs to optimize credit analysis systems and customer service desks across rural networks.",
        readingTime: "5 min read",
        fullText: "Leading banks are rolling out native LLM assistants built on transformers. These models process customer financial histories locally to automate credit scoring. Industry experts suggest it reduces loan turnaround times from days to minutes. Early reports indicate customer query satisfaction increased by 40% across regional cooperative banks."
      },
      {
        headline: "SaaS Startups Leverage Foundation Models for Automation",
        source: "Economic Times",
        date: "May 29, 2026",
        shortDescription: "A new wave of SaaS companies use light-weight foundation models to deliver affordable workflow automation tools to small businesses.",
        readingTime: "3 min read",
        fullText: "SaaS startups are moving away from massive commercial models towards task-specific foundation models. By using smaller, open-weights models, they reduce inference costs significantly. This enables affordable automation tools for small and medium enterprises. Analysts predict a major surge in micro-SaaS platforms focusing on localized business problems."
      }
    ],
    "The Hindu": [
      {
        headline: "IIT Madras Launches Open-Source Bilingual LLM Initiative",
        source: "The Hindu",
        date: "June 15, 2026",
        shortDescription: "Academic researchers publish new dataset weights for regional languages to help developers build accessible tools for rural populations.",
        readingTime: "4 min read",
        fullText: "IIT Madras researchers have launched a breakthrough open-weights multilingual LLM. The model is specifically optimized for Indian languages, including Tamil, Hindi, and Telugu. By combining transformer architecture with curated translation pairs, it delivers high accuracy in complex sentence conversion. This helps bridge the digital divide for non-English speakers."
      },
      {
        headline: "Ethical Concerns Raised Over AI Deployment in Agriculture",
        source: "The Hindu",
        date: "June 08, 2026",
        shortDescription: "Experts call for strong guardrails as machine learning systems start determining crop insurance payouts and credit access metrics.",
        readingTime: "6 min read",
        fullText: "The integration of machine learning in rural credit assessment is facing scrutiny from farm unions. Activists raise concerns that automated scoring algorithms penalize farmers unfairly due to historical data bias. They argue for transparent scoring models and a clear appeals process. Policymakers are drafting guidelines to ensure ethical algorithm design in agriculture."
      },
      {
        headline: "Translating Tech: The Promise of Language Models in Local Governance",
        source: "The Hindu",
        date: "May 25, 2026",
        shortDescription: "Municipal corporations deploy chat systems to help citizens navigate welfare application files in regional dialects.",
        readingTime: "4 min read",
        fullText: "Local governance is undergoing a digital upgrade through bilingual models. Citizens can now query municipal offices about drinking water pipelines, road repairs, and pension files in local languages. The assistant transcribes and processes inquiries instantly. Early trials show a 60% reduction in processing delays at local welfare departments."
      }
    ],
    "Reuters": [
      {
        headline: "EU Commits Billions to Sovereign AI Server Infrastructure",
        source: "Reuters",
        date: "June 17, 2026",
        shortDescription: "European Commission announces major grants to establish public supercomputing clusters running local open-weights foundation models.",
        readingTime: "5 min read",
        fullText: "The European Union is stepping up its push for AI Sovereignty with a multi-billion euro package. The funds will build server farms powered by energy-efficient GPUs. European leaders emphasize that hosting critical models on sovereign soil is crucial for data privacy and industrial competitiveness. Startups across France and Germany are slated to receive immediate computing access."
      },
      {
        headline: "Transformer Architecture Optimization Cuts Server Power Use",
        source: "Reuters",
        date: "June 10, 2026",
        shortDescription: "Computer scientists develop a new sparse-attention mechanism that halves transformer model power draw during training runs.",
        readingTime: "4 min read",
        fullText: "A global group of researchers has developed a new sparse-attention model for transformers. By skipping redundant calculations, the architecture reduces electricity consumption by up to 50% without losing text accuracy. This breakthrough addresses concerns about the massive environmental footprint of global AI server arrays."
      },
      {
        headline: "Tech Giants Shift Focus to Small Reasoning Models",
        source: "Reuters",
        date: "May 27, 2026",
        shortDescription: "Major silicon valley companies prioritize compact reasoning engines that can run locally on laptops and mobile devices.",
        readingTime: "5 min read",
        fullText: "The race for AI model size is shifting towards local efficiency. Major developers are launching small reasoning models that perform logical deduction locally on consumer hardware. This minimizes dependency on cloud servers, reduces latency, and protects user data. Industry analysts expect consumer electronics brands to embed these models in upcoming hardware releases."
      }
    ]
  },
  "Inflation": {
    "Economic Times": [
      {
        headline: "RBI Keeps Repo Rate Steady Amid Sticky Vegetable Inflation",
        source: "Economic Times",
        date: "June 16, 2026",
        shortDescription: "Monetary policy committee decides to maintain status quo on borrowing costs, citing volatile food price supply curves.",
        readingTime: "5 min read",
        fullText: "The Reserve Bank of India kept the repo rate unchanged at 6.5% during its recent review. The governor stated that while core inflation shows signs of easing, volatile food prices prevent a rate cut. Economists suggest borrowing costs will remain high until supply chain bottlenecks resolve. This decision holds bank loan interest rates steady for consumers."
      },
      {
        headline: "GDP Growth Projections Remain Strong Despite Monetary Tightening",
        source: "Economic Times",
        date: "June 09, 2026",
        shortDescription: "Finance ministry expects economic output to exceed 7% as industrial output and urban consumption show strong resilience.",
        readingTime: "4 min read",
        fullText: "India's economic output is projected to remain resilient. Despite prolonged high interest rates, manufacturing output and services growth continue to expand. The Finance Minister noted that strong domestic consumption is shielding the economy from global headwinds. However, micro-enterprises warn that high borrowing costs are limiting expansion plans."
      },
      {
        headline: "Supply Chain Bottlenecks Fuel Domestic Price Pressures",
        source: "Economic Times",
        date: "May 28, 2026",
        shortDescription: "Logistical delays and high transport fuel prices impact retail pricing across key consumer manufacturing segments.",
        readingTime: "4 min read",
        fullText: "Manufacturers are passing rising input costs on to retail consumers. Logistical delays at primary sea ports have increased freight charges significantly. Combined with steady transport fuel costs, consumer items are seeing price increases. Retail associations call for tax reductions on logistics to cool down inflation pressures."
      }
    ],
    "The Hindu": [
      {
        headline: "Wholesale Price Inflation Hits Five-Month High",
        source: "The Hindu",
        date: "June 14, 2026",
        shortDescription: "Rising costs of metal and chemical inputs push wholesale pricing index upwards, signaling consumer pricing pressures ahead.",
        readingTime: "3 min read",
        fullText: "Wholesale price inflation rose sharply last month, driven by metal and chemical commodities. This upward pressure is expected to impact retail consumer prices in the coming quarters. Financial analysts note that supply chain disruptions from trade conflicts are major drivers. They urge the government to lower import tariffs on essential raw materials."
      },
      {
        headline: "Impact of High Interest Rates on Housing Sector Analyzed",
        source: "The Hindu",
        date: "June 07, 2026",
        shortDescription: "Real estate associations report a slowdown in mid-tier housing projects as home loan interest rates remain elevated.",
        readingTime: "5 min read",
        fullText: "Elevated borrowing costs are cooling the mid-tier housing market. Property buyers are postponing purchases due to high monthly loan payments. Real estate developers are offering discount schemes to clear inventory. However, luxury housing segments continue to show strong activity, highlighting a widening wealth gap in urban centers."
      },
      {
        headline: "Central Banks Urged to Prioritize Job Growth Over Price Stability",
        source: "The Hindu",
        date: "May 24, 2026",
        shortDescription: "Leading economists issue joint statement advising monetary regulators to stop raising interest rates to protect employment numbers.",
        readingTime: "4 min read",
        fullText: "A group of prominent economists has urged central banks to reassess their inflation targets. They argue that raising the repo rate further to fight inflation risks causing widespread job losses. The statement suggests that current price rises are driven by supply supply shocks, which interest rate hikes cannot fix, rather than excess demand."
      }
    ],
    "Reuters": [
      {
        headline: "US Core Inflation Eases Slightly, Opening Door for Rate Cut",
        source: "Reuters",
        date: "June 15, 2026",
        shortDescription: "Consumer price index data shows mild decline, prompting global markets to expect interest rate relief by autumn.",
        readingTime: "4 min read",
        fullText: "The US Consumer Price Index showed inflation slowing to an annual rate of 3.1% last month. The core index, which excludes food and energy, also cooled. Analysts expect the Federal Reserve to implement its first interest rate cut in years soon. Global stock markets reacted positively to the news, projecting lower international borrowing costs."
      },
      {
        headline: "Global GDP Growth Face Headwinds as Monetary Tightening Bites",
        source: "Reuters",
        date: "June 08, 2026",
        shortDescription: "IMF warns of sluggish global trade and business investments as borrowing costs stay elevated across major economies.",
        readingTime: "5 min read",
        fullText: "The International Monetary Fund warned that global economic growth is slowing. High interest rates, designed to cool inflation, have reduced business investments and consumer spending. While systemic banking failures have been avoided, the IMF advises countries to implement structural reforms to boost productivity rather than relying solely on central bank actions."
      },
      {
        headline: "Commodity Price Volatility Snarls Emerging Market Central Banks",
        source: "Reuters",
        date: "May 26, 2026",
        shortDescription: "Fluctuations in crude oil and metal futures force emerging market regulators to maintain high foreign exchange reserves.",
        readingTime: "5 min read",
        fullText: "Emerging economies face difficult policy choices due to volatile global commodity markets. Fluctuating crude oil and steel prices make domestic inflation tracking difficult. Central banks in these regions are keeping interest rates high to prevent capital outflows, even as local manufacturing slows down. Analysts emphasize the need for regional trade agreements."
      }
    ]
  }
};

// Default related articles for other keywords
const defaultPreseededArticles = (conceptName: string): Record<string, RelatedArticle[]> => {
  return {
    "Economic Times": [
      {
        headline: `How ${conceptName} is Redefining Indian Corporate Strategy`,
        source: "Economic Times",
        date: "June 14, 2026",
        shortDescription: `Leading Indian enterprises integrate systems related to ${conceptName} to streamline operations and enhance supply chain visibility.`,
        readingTime: "4 min read",
        fullText: `Corporate investments in ${conceptName} are reaching historic highs. Major engineering and retail firms are deploying new frameworks to monitor resource allocation and predict bottlenecks. Industry heads believe this integration will define corporate competitiveness over the next decade, urging educational institutes to offer specialized training modules.`
      },
      {
        headline: `Sovereign Funding Earmarked for ${conceptName} Research`,
        source: "Economic Times",
        date: "June 05, 2026",
        shortDescription: `Government sets up dedicated venture fund to support tech startups working on specialized ${conceptName} initiatives.`,
        readingTime: "3 min read",
        fullText: `A new public-private venture fund has been approved to boost development in ${conceptName}. The program will provide equity grants to early-stage deep tech startups. The goal is to build local capabilities, ensuring national independence in critical technologies. Several incubators at premier institutes have been selected as partner hubs.`
      },
      {
        headline: `Experts Debate the Fiscal Impact of ${conceptName} Trends`,
        source: "Economic Times",
        date: "May 20, 2026",
        shortDescription: "Economists outline how structural changes in technology affect capital investments and credit markets.",
        readingTime: "5 min read",
        fullText: `A panel of macroeconomists analyzed the fiscal implications of expanding ${conceptName} systems. They note that heavy infrastructure investments could pressure capital markets, potentially raising corporate bond yields. However, the long-term productivity gains are expected to offset these costs, leading to stable economic expansion.`
      }
    ],
    "The Hindu": [
      {
        headline: `Academic Panel Recommends National Syllabus Update for ${conceptName}`,
        source: "The Hindu",
        date: "June 11, 2026",
        shortDescription: "Education ministry drafts guidelines to integrate foundational courses in universities to prepare students for tech roles.",
        readingTime: "4 min read",
        fullText: `A high-level educational committee has submitted a roadmap to integrate ${conceptName} concepts into college curricula. The proposal suggests starting with basic courses in engineering and economics departments. The goal is to build a skilled workforce capable of handling next-generation infrastructure projects. Implementation is expected by next academic year.`
      },
      {
        headline: `Socio-Economic Study Tracks the Real-World Impact of ${conceptName}`,
        source: "The Hindu",
        date: "June 03, 2026",
        shortDescription: "Non-profit research reveals how automated workflows and system adjustments alter employment dynamics in manufacturing hubs.",
        readingTime: "5 min read",
        fullText: `A study tracking employment trends in major manufacturing zones indicates that adopting ${conceptName} systems changes job profiles rather than reducing them. Workers are transitioning from manual data entry to system operations. The report emphasizes the need for comprehensive worker retraining programs to prevent structural unemployment.`
      },
      {
        headline: `Unlocking Potential: The Growth of Localized ${conceptName} Applications`,
        source: "The Hindu",
        date: "May 18, 2026",
        shortDescription: "Rural technology centers build compact, low-cost applications to solve local community issues.",
        readingTime: "4 min read",
        fullText: `Grassroots innovators are adapting ${conceptName} systems to solve regional issues, from water distribution to agricultural logistics. By using light-weight setups, they run tools on basic solar power. These community projects demonstrate that advanced concepts can be adapted to serve public needs effectively, without requiring massive corporate infrastructure.`
      }
    ],
    "Reuters": [
      {
        headline: `Global Tech Alliance Announces Standards for ${conceptName}`,
        source: "Reuters",
        date: "June 13, 2026",
        shortDescription: "International industry group publishes unified interoperability frameworks to ensure safe global deployments.",
        readingTime: "4 min read",
        fullText: `An alliance of leading technology firms and research institutes has launched unified guidelines for ${conceptName}. The framework focuses on safety protocols, data interoperability, and transparent scoring models. The standards aim to simplify international deployments and foster cooperation across borders, while respecting regional regulatory policies.`
      },
      {
        headline: `Silicon Valley VC Funding Shifts Focus to ${conceptName} Startups`,
        source: "Reuters",
        date: "June 04, 2026",
        shortDescription: "Venture capitalists redirect capital away from consumer web applications to invest in deep tech hardware systems.",
        readingTime: "5 min read",
        fullText: `Investment patterns in technology are shifting. Top venture capital firms are raising specialized funds targeting startups in ${conceptName}. General partner logs show that deep tech, hardware infrastructure, and security software are now highly prioritized over consumer applications. Investors seek companies with strong patent profiles and technical barriers.`
      },
      {
        headline: `Regulatory Watch: Global Governments Review ${conceptName} Policies`,
        source: "Reuters",
        date: "May 22, 2026",
        shortDescription: "Lawmakers draft comprehensive bills to monitor data compliance and competition practices in tech sectors.",
        readingTime: "5 min read",
        fullText: `Policy committees in major economies are drafting regulations to govern ${conceptName}. The focus is on ensuring fair competition, protecting data privacy, and establishing clear liability rules. Industry representatives warn that overly strict rules could stifle startup growth, while consumer advocacy groups demand strong enforcement mechanisms.`
      }
    ]
  };
};


export default function Home() {
  // Input State
  const [inputValue, setInputValue] = useState("");
  const [language, setLanguage] = useState("en-en");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Output State
  const [cards, setCards] = useState<FlashCard[]>([]);
  const [keywords, setKeywords] = useState<Keyword[]>([]);
  const [currentArticleTitle, setCurrentArticleTitle] = useState("New Article Study Notes");
  const [currentArticleText, setCurrentArticleText] = useState("");
  
  // Interactive Panels
  const [selectedWord, setSelectedWord] = useState<Keyword | null>(null);
  const [vocabPanelOpen, setVocabPanelOpen] = useState(false);
  
  // Navigation Tabs: Study Notes, Daily Digest, Knowledge Graph, Saved Articles (which acts as a tab now)
  const [activeTab, setActiveTab] = useState<"cards" | "digest" | "graph" | "saved">("cards");

  // Topic Explorer States
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const [followedTopics, setFollowedTopics] = useState<string[]>([]);
  const [explorerFilter, setExplorerFilter] = useState<"all" | "interests">("all");

  // Selected Concept state for Phase 5 Concept Explorer
  const [selectedConcept, setSelectedConcept] = useState<Keyword | null>(null);

  // LocalStorage / User History States
  const [savedArticles, setSavedArticles] = useState<SavedArticle[]>([]);
  const [searchSaved, setSearchSaved] = useState("");
  
  // Vocabulary Memory stats (Phase 8 Trackers)
  const [conceptsLearned, setConceptsLearned] = useState<string[]>([]);
  const [domainsExplored, setDomainsExplored] = useState<string[]>(["Technology", "General"]);
  const [recentTopics, setRecentTopics] = useState<string[]>([]);
  const [conceptMemory, setConceptMemory] = useState<Record<string, ConceptMemoryItem>>({});

  // Graph state (Force directed or custom interactive coordinate systems matching nodes)
  const [graphNodes, setGraphNodes] = useState<GraphNode[]>([
    { id: "ai", label: "Artificial Intelligence", category: "Technology", x: 100, y: 150, expanded: true, visible: true, size: 24 },
    { id: "fm", label: "Foundation Models", category: "Technology", x: 250, y: 150, parentId: "ai", expanded: true, visible: true, size: 20 },
    { id: "llm", label: "LLMs", category: "Technology", x: 400, y: 100, parentId: "fm", expanded: true, visible: true, size: 18 },
    { id: "tf", label: "Transformers", category: "Technology", x: 550, y: 100, parentId: "llm", expanded: true, visible: true, size: 16 },
    { id: "gpu", label: "GPUs", category: "Technology", x: 700, y: 150, parentId: "tf", expanded: true, visible: true, size: 18 },
    { id: "sc", label: "Semiconductors", category: "Technology", x: 850, y: 150, parentId: "gpu", expanded: true, visible: true, size: 22 },
    
    { id: "inf", label: "Inflation", category: "Economy", x: 100, y: 350, expanded: true, visible: true, size: 24 },
    { id: "ir", label: "Interest Rates", category: "Economy", x: 250, y: 350, parentId: "inf", expanded: true, visible: true, size: 20 },
    { id: "rr", label: "Repo Rate", category: "Economy", x: 400, y: 300, parentId: "ir", expanded: true, visible: true, size: 18 },
    { id: "cb", label: "Central Banks", category: "Economy", x: 550, y: 350, parentId: "rr", expanded: true, visible: true, size: 20 },
    { id: "gdp", label: "GDP", category: "Economy", x: 700, y: 350, parentId: "cb", expanded: true, visible: true, size: 22 }
  ]);

  // Load Saved data from LocalStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("newswise_saved");
      if (saved) setSavedArticles(JSON.parse(saved));

      const learned = localStorage.getItem("newswise_learned_concepts");
      if (learned) setConceptsLearned(JSON.parse(learned));

      const domains = localStorage.getItem("newswise_domains");
      if (domains) setDomainsExplored(JSON.parse(domains));

      const topics = localStorage.getItem("newswise_topics");
      if (topics) setRecentTopics(JSON.parse(topics));

      const memory = localStorage.getItem("newswise_concept_memory");
      if (memory) setConceptMemory(JSON.parse(memory));

      const followed = localStorage.getItem("newswise_followed_topics");
      if (followed) setFollowedTopics(JSON.parse(followed));
    } catch (e) {
      console.error("Failed loading from local storage", e);
    }
  }, []);

  const toggleFollowTopic = (topicId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = followedTopics.includes(topicId)
      ? followedTopics.filter(id => id !== topicId)
      : [...followedTopics, topicId];
    setFollowedTopics(updated);
    localStorage.setItem("newswise_followed_topics", JSON.stringify(updated));
  };

  // Save updates helper
  const updateSavedArticlesState = (updatedList: SavedArticle[]) => {
    setSavedArticles(updatedList);
    localStorage.setItem("newswise_saved", JSON.stringify(updatedList));
  };

  // Generate Flashcards Action (Main Learning loop trigger)
  const handleGenerate = async (overrideText?: string, customTitle?: string) => {
    const textToProcess = overrideText || inputValue;
    if (!textToProcess.trim()) return;

    setLoading(true);
    setErrorMsg("");
    setSelectedWord(null);
    setVocabPanelOpen(false);
    setSelectedConcept(null);

    try {
      const res = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          articleText: textToProcess,
          selectedLanguage: language
        })
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        const specificError = errorData.error || "Failed to process request";
        throw new Error(specificError);
      }

      const data = await res.json();
      
      if (data.cards) setCards(data.cards);
      
      // Phase 3 & 7: Filter and highlight only terms actually present in the article
      let filteredKeywords: Keyword[] = [];
      const lowerText = textToProcess.toLowerCase();
      if (data.keywords) {
        filteredKeywords = data.keywords.filter((kw: Keyword) => {
          return lowerText.includes(kw.term.toLowerCase());
        });
      }
      setKeywords(filteredKeywords);
      setCurrentArticleText(textToProcess);

      // Determine a Title
      let inferredTitle = customTitle || "Article Summary";
      if (!customTitle) {
        if (textToProcess.startsWith("http")) {
          try {
            const urlObj = new URL(textToProcess);
            inferredTitle = `Summary from ${urlObj.hostname}`;
          } catch {
            inferredTitle = "Web Article Summary";
          }
        } else {
          inferredTitle = textToProcess.split("\n")[0].slice(0, 50);
          if (textToProcess.length > 50) inferredTitle += "...";
        }
      }
      setCurrentArticleTitle(inferredTitle);
      setActiveTab("cards");

      // Update Vocabulary Memory & Concept Frequency (Phase 8)
      const updatedMemory = { ...conceptMemory };
      const currentTimestamp = new Date().toLocaleDateString();

      filteredKeywords.forEach((kw) => {
        if (!updatedMemory[kw.term]) {
          updatedMemory[kw.term] = {
            term: kw.term,
            frequency: 0,
            lastSeen: currentTimestamp,
            articles: []
          };
        }
        updatedMemory[kw.term].frequency += 1;
        updatedMemory[kw.term].lastSeen = currentTimestamp;
        if (!updatedMemory[kw.term].articles.includes(inferredTitle)) {
          updatedMemory[kw.term].articles.push(inferredTitle);
        }

        // Dynamically add a node to the Knowledge Graph if it isn't already there! (Phase 7)
        setGraphNodes((prevNodes) => {
          const exists = prevNodes.some(n => n.label.toLowerCase() === kw.term.toLowerCase());
          if (exists) return prevNodes;

          // Pick location near parent or technology hub
          const randomX = 300 + Math.random() * 400;
          const randomY = 200 + Math.random() * 200;
          return [
            ...prevNodes,
            {
              id: kw.term.toLowerCase().replace(/\s+/g, "-"),
              label: kw.term,
              category: textToProcess.toLowerCase().includes("inflation") ? "Economy" : "Technology",
              x: randomX,
              y: randomY,
              expanded: true,
              visible: true,
              size: 16
            }
          ];
        });
      });

      setConceptMemory(updatedMemory);
      localStorage.setItem("newswise_concept_memory", JSON.stringify(updatedMemory));

      if (filteredKeywords.length > 0) {
        const newTerms = filteredKeywords.map((k) => k.term);
        const uniqueLearned = Array.from(new Set([...conceptsLearned, ...newTerms]));
        setConceptsLearned(uniqueLearned);
        localStorage.setItem("newswise_learned_concepts", JSON.stringify(uniqueLearned));

        // Infer domain
        let inferredDomain = "General";
        if (textToProcess.toLowerCase().includes("semiconductor") || textToProcess.toLowerCase().includes("ai") || textToProcess.toLowerCase().includes("model")) {
          inferredDomain = "Technology";
        } else if (textToProcess.toLowerCase().includes("inflation") || textToProcess.toLowerCase().includes("gdp") || textToProcess.toLowerCase().includes("rate")) {
          inferredDomain = "Economy";
        }
        const uniqueDomains = Array.from(new Set([...domainsExplored, inferredDomain]));
        setDomainsExplored(uniqueDomains);
        localStorage.setItem("newswise_domains", JSON.stringify(uniqueDomains));
      }

      // Add to recent topics
      const updatedTopics = Array.from(new Set([inferredTitle, ...recentTopics])).slice(0, 5);
      setRecentTopics(updatedTopics);
      localStorage.setItem("newswise_topics", JSON.stringify(updatedTopics));

    } catch (error: unknown) {
      const err = error as Error;
      console.error(err);
      setErrorMsg(err.message || "Failed to process request");
    } finally {
      setLoading(false);
    }
  };

  // Save current article
  const handleSaveArticle = () => {
    if (cards.length === 0) return;
    const isAlreadySaved = savedArticles.some(art => art.title === currentArticleTitle);
    if (isAlreadySaved) {
      alert("This article is already saved.");
      return;
    }

    const newSaved: SavedArticle = {
      id: Date.now().toString(),
      title: currentArticleTitle,
      date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }),
      source: inputValue.startsWith("http") ? new URL(inputValue).hostname : "Pasted Text",
      language: language === "en-en" ? "English" : language === "en-ta" ? "English → Tamil" : "Tamil → English",
      readingTime: `${Math.max(1, Math.ceil(inputValue.length / 800))} min read`,
      cards,
      keywords,
      rawText: currentArticleText
    };

    updateSavedArticlesState([newSaved, ...savedArticles]);
  };

  // Delete saved article
  const handleDeleteArticle = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const filtered = savedArticles.filter(art => art.id !== id);
    updateSavedArticlesState(filtered);
  };

  // Open saved article
  const handleOpenSaved = (art: SavedArticle) => {
    setCards(art.cards);
    setKeywords(art.keywords);
    setCurrentArticleTitle(art.title);
    setCurrentArticleText(art.rawText || "");
    setSelectedWord(null);
    setVocabPanelOpen(false);
    setSelectedConcept(null);
    setActiveTab("cards");
  };

  // Highlight keywords within text utility (Amber underline for actual terms present in text)
  const renderHighlightedContent = (text: string) => {
    if (!keywords || keywords.length === 0) return text;
    
    // Sort descending by length to avoid partial matches on nested words
    const sortedKeywords = [...keywords].sort((a, b) => b.term.length - a.term.length);
    const escapedTerms = sortedKeywords.map(k => k.term.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')).join('|');
    if (!escapedTerms) return text;

    const regex = new RegExp(`\\b(${escapedTerms})\\b`, 'gi');
    const parts = text.split(regex);

    return parts.map((part, index) => {
      const matchedKeyword = keywords.find(k => k.term.toLowerCase() === part.toLowerCase());
      if (matchedKeyword) {
        return (
          <span 
            key={index} 
            className="keyword-highlight"
            onClick={() => {
              setSelectedWord(matchedKeyword);
              setVocabPanelOpen(true);
            }}
          >
            {part}
          </span>
        );
      }
      return part;
    });
  };

  // Node branch collapse / expand toggle
  const toggleNodeExpansion = (nodeId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setGraphNodes(prev => prev.map(node => {
      if (node.id === nodeId) {
        return { ...node, expanded: !node.expanded };
      }
      return node;
    }));
  };

  // Related articles generation dynamically based on Phase 6 & 7 specs
  const getRelatedArticlesForConcept = (conceptName: string) => {
    return preseededSourceArticles[conceptName] || defaultPreseededArticles(conceptName);
  };

  const filteredSaved = savedArticles.filter(art => 
    art.title.toLowerCase().includes(searchSaved.toLowerCase())
  );

  return (
    <div className="layout-container">
      {/* Sidebar - Navigation, Stats & Memory */}
      <aside className="sidebar">
        <div className="sidebar-header" onClick={() => { setSelectedConcept(null); setSelectedWord(null); setActiveTab("cards"); }}>
          <BookMarked size={20} className="icon-accent" />
          <div>
            <h2>NewsWise</h2>
            <span className="tiny-label">Personal Companion</span>
          </div>
        </div>

        {/* Navigation Tabs Links (Phase 4 Specification alignment) */}
        <nav className="sidebar-menu-links">
          <button 
            className={`menu-link-btn ${activeTab === 'cards' ? 'active' : ''}`}
            onClick={() => { setSelectedConcept(null); setActiveTab('cards'); }}
          >
            <BookOpen size={16} />
            Study Notes
          </button>
          <button 
            className={`menu-link-btn ${activeTab === 'digest' ? 'active' : ''}`}
            onClick={() => { setSelectedConcept(null); setActiveTopic(null); setActiveTab('digest'); }}
          >
            <Compass size={16} />
            Topic Explorer
          </button>
          <button 
            className={`menu-link-btn ${activeTab === 'graph' ? 'active' : ''}`}
            onClick={() => { setSelectedConcept(null); setActiveTab('graph'); }}
          >
            <BrainCircuit size={16} />
            Knowledge Graph
          </button>
          <button 
            className={`menu-link-btn ${activeTab === 'saved' ? 'active' : ''}`}
            onClick={() => { setSelectedConcept(null); setActiveTab('saved'); }}
          >
            <BookMarked size={16} />
            Saved Articles ({savedArticles.length})
          </button>
        </nav>
        
        {/* Vocabulary Memory Dashboard Tracker (Phase 8 Metrics) */}
        <div className="vocab-memory-section">
          <div className="sidebar-sub-header">
            <BrainCircuit size={16} className="icon-accent" />
            <h3>Vocabulary Memory</h3>
          </div>
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-value">{conceptsLearned.length}</span>
              <span className="stat-label">Concepts Learned</span>
            </div>
            <div className="stat-card">
              <span className="stat-value">{domainsExplored.length}</span>
              <span className="stat-label">Domains Explored</span>
            </div>
          </div>
          
          {Object.keys(conceptMemory).length > 0 && (
            <div className="frequency-tracker-list">
              <span className="tiny-label">Term Frequency (Repeats Avoided):</span>
              <div className="freq-items">
                {Object.values(conceptMemory).slice(-3).map((item) => (
                  <div key={item.term} className="freq-row">
                    <span className="freq-name">{item.term}</span>
                    <span className="freq-badge">{item.frequency}x</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-viewport">
        {/* Top Header */}
        <header className="app-header">
          <div className="brand">
            <div className="brand-logo">NW</div>
            <div>
              <h1 className="logo-text">NewsWise</h1>
              <p className="subtitle">UNDERSTAND. LEARN. REMEMBER.</p>
            </div>
          </div>

          <div className="quick-stats-pills">
            <span className="stat-pill">gpt-5-mini active</span>
            <span className="stat-pill">Secure server-side API</span>
          </div>
        </header>

        {/* Input & URL Extraction Area */}
        <section className="input-section">
          <div className="textarea-wrapper">
            <textarea
              placeholder="Paste an article URL (e.g. https://nytimes.com/tech-story) or article text here..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              rows={3}
            />
            {inputValue && (
              <button className="clear-input-btn" onClick={() => setInputValue("")}>
                Clear
              </button>
            )}
          </div>

          <div className="controls-row">
            <div className="selector-wrapper">
              <span className="selector-label">Language:</span>
              <select 
                value={language} 
                onChange={(e) => setLanguage(e.target.value)}
                className="language-selector"
              >
                <option value="en-en">English → English</option>
                <option value="en-ta">English → Tamil</option>
                <option value="ta-en">Tamil → English</option>
              </select>
            </div>

            <button 
              className="generate-btn" 
              onClick={() => handleGenerate()}
              disabled={loading || !inputValue.trim()}
            >
              {loading ? (
                <>
                  <div className="spinner"></div>
                  Extracting & Analyzing...
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  Generate Flash Cards
                </>
              )}
            </button>
          </div>
        </section>

        {errorMsg && (
          <div className="error-alert-box animate-fade-in">
            <Info size={16} className="err-icon" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Dynamic Views & Concept Panel */}
        <div className="view-content-wrapper">
          {/* Phase 5: Selected Concept Panel Details */}
          {selectedConcept ? (
            <div className="concept-explorer-page animate-fade-in">
              <div className="concept-explorer-header">
                <button className="back-btn" onClick={() => setSelectedConcept(null)}>
                  ← Back to Graph
                </button>
                <span className="concept-badge-indicator">Concept Node Page</span>
              </div>

              <div className="concept-detail-card">
                <h2 className="concept-title-large">{selectedConcept.term}</h2>
                
                <div className="concept-definition-block">
                  <h4>Definition</h4>
                  <p>{selectedConcept.meaning}</p>
                </div>

                <div className="concept-explanation-block">
                  <h4>Simple Explanation</h4>
                  <p>{selectedConcept.simpleExplanation}</p>
                </div>

                {selectedConcept.example && (
                  <div className="concept-example-block">
                    <h4>Example Sentence</h4>
                    <p className="italic">{"\""}{selectedConcept.example}{"\""}</p>
                  </div>
                )}

                {/* Parent, Child and Related concept structure (Phase 5) */}
                <div className="relationships-grid">
                  <div className="rel-column">
                    <h5>Parent Concepts</h5>
                    <div className="rel-tags">
                      {selectedConcept.parents && selectedConcept.parents.length > 0 ? (
                        selectedConcept.parents.map(p => (
                          <span key={p} className="rel-tag parent">{p}</span>
                        ))
                      ) : (
                        <span className="no-rel">None</span>
                      )}
                    </div>
                  </div>
                  <div className="rel-column">
                    <h5>Child Concepts</h5>
                    <div className="rel-tags">
                      {selectedConcept.children && selectedConcept.children.length > 0 ? (
                        selectedConcept.children.map(c => (
                          <span key={c} className="rel-tag child">{c}</span>
                        ))
                      ) : (
                        <span className="no-rel">None</span>
                      )}
                    </div>
                  </div>
                  <div className="rel-column">
                    <h5>Related Concepts</h5>
                    <div className="rel-tags">
                      {selectedConcept.relatedConcepts && selectedConcept.relatedConcepts.length > 0 ? (
                        selectedConcept.relatedConcepts.map(rc => (
                          <span key={rc} className="rel-tag related">{rc}</span>
                        ))
                      ) : (
                        <span className="no-rel">None</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Related Articles Engine Section (Phase 6) */}
              <div className="related-articles-section">
                <h3 className="section-title-related">
                  <Globe size={18} className="icon-accent" />
                  Related News Articles
                </h3>
                <p className="desc-related">Retrieve verified articles across publication houses to expand your study log.</p>

                <div className="sources-tabs-container">
                  {Object.entries(getRelatedArticlesForConcept(selectedConcept.term)).map(([source, articles]) => (
                    <div key={source} className="source-group-block">
                      <h4 className="source-group-title">{source} ({articles.length} articles)</h4>
                      <div className="related-articles-grid">
                        {articles.map((item, idx) => (
                          <div key={idx} className="related-article-card">
                            <div className="related-card-meta">
                              <span className="rel-date">{item.date}</span>
                              <span className="rel-read">{item.readingTime}</span>
                            </div>
                            <h5 className="rel-headline">{item.headline}</h5>
                            <p className="rel-description">{item.shortDescription}</p>
                            <button 
                              className="open-article-loop-btn"
                              onClick={() => {
                                setInputValue(item.fullText);
                                handleGenerate(item.fullText, item.headline);
                              }}
                            >
                              Open Article & Study <ArrowRight size={12} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Default Active Views */}
              {activeTab === "cards" && (
                <div className="cards-view-layout">
                  {cards.length > 0 ? (
                    <div className="study-notes-container animate-fade-in">
                      <div className="study-notes-header">
                        <h2>{currentArticleTitle}</h2>
                        <button 
                          className="save-article-action-btn"
                          onClick={handleSaveArticle}
                        >
                          <FolderPlus size={16} />
                          Save to Library
                        </button>
                      </div>

                      <p className="highlight-tip">
                        <Info size={14} className="tip-icon" />
                        Technical terms are underlined in <span style={{ color: "var(--keyword-highlight)" }}>Amber</span>. Click any word to trigger the explainer drawer.
                      </p>

                      <div className="flashcards-grid">
                        {cards.map((card, idx) => (
                          <div key={idx} className="flashcard-item">
                            <div className="card-pill">Card {idx + 1} ({card.title})</div>
                            <h3 className="card-title">{card.title}</h3>
                            <p className="card-text">
                              {renderHighlightedContent(card.content)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="cards-placeholder">
                      <div className="placeholder-illustration">
                        <BookOpen size={48} />
                      </div>
                      <h3>NewsWise Living Companion</h3>
                      <p>Paste an article URL, extract webpage HTML seamlessly, and build your custom knowledge clusters.</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === "digest" && (
                <div className="digest-view-container animate-fade-in">
                  {activeTopic === null ? (
                    <div className="topic-explorer-container">
                      <div className="topic-explorer-header">
                        <div className="explore-title-wrap">
                          <h2>Explore Topics</h2>
                          <p>Select a sector to view top news articles, key concepts, and connected knowledge networks.</p>
                        </div>

                        {/* Personalization filter */}
                        <div className="topic-filter-tabs">
                          <button 
                            className={`filter-tab-btn ${explorerFilter === 'all' ? 'active' : ''}`}
                            onClick={() => setExplorerFilter('all')}
                          >
                            All Topics
                          </button>
                          <button 
                            className={`filter-tab-btn ${explorerFilter === 'interests' ? 'active' : ''}`}
                            onClick={() => setExplorerFilter('interests')}
                          >
                            My Interests ({followedTopics.length})
                          </button>
                        </div>
                      </div>

                      {explorerFilter === 'interests' && followedTopics.length === 0 ? (
                        <div className="interests-empty-state animate-fade-in">
                          <h3>No followed topics yet</h3>
                          <p>Click the star icon (★) on any topic card below to add it to your interests feed.</p>
                        </div>
                      ) : (
                        <div className="topic-grid">
                          {topicsData
                            .filter(t => explorerFilter === 'all' || followedTopics.includes(t.id))
                            .map((topic) => (
                              <div 
                                key={topic.id} 
                                className="topic-card animate-fade-in"
                                onClick={() => setActiveTopic(topic.id)}
                              >
                                <div className="topic-card-header">
                                  <span className="topic-icon-wrap">{topic.icon}</span>
                                  <button 
                                    className={`topic-star-btn ${followedTopics.includes(topic.id) ? 'followed' : ''}`}
                                    onClick={(e) => toggleFollowTopic(topic.id, e)}
                                    title={followedTopics.includes(topic.id) ? "Remove from Interests" : "Add to Interests"}
                                  >
                                    <Star size={18} fill={followedTopics.includes(topic.id) ? "var(--keyword-highlight)" : "none"} />
                                  </button>
                                </div>
                                <div className="topic-card-body">
                                  <h3>{topic.title}</h3>
                                  <div className="topic-card-concepts">
                                    {topic.concepts.slice(0, 3).map((concept) => (
                                      <span key={concept} className="concept-chip-mini">{concept}</span>
                                    ))}
                                    {topic.concepts.length > 3 && (
                                      <span className="concept-chip-mini">+{topic.concepts.length - 3} more</span>
                                    )}
                                  </div>
                                </div>
                                <div className="topic-card-footer">
                                  <span>Explore Topic</span>
                                  <ArrowRight size={14} />
                                </div>
                              </div>
                            ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    (() => {
                      const currentTopic = topicsData.find(t => t.id === activeTopic);
                      if (!currentTopic) return null;

                      return (
                        <div className="topic-view-container animate-fade-in">
                          <div className="topic-view-back-row">
                            <button className="topic-back-btn" onClick={() => setActiveTopic(null)}>
                              <ArrowLeft size={14} /> Back to Topics
                            </button>
                          </div>

                          <div className="topic-view-header">
                            <h2 className="topic-view-title">
                              <span>{currentTopic.icon}</span> {currentTopic.title}
                            </h2>
                          </div>

                          {/* 1. One Insight Card */}
                          <div className="topic-insight-card">
                            <span className="insight-badge">Takeaway Insight</span>
                            <p className="insight-text">&quot;{currentTopic.insight}&quot;</p>
                          </div>

                          {/* 2. Key Concepts & 3. Knowledge Graph side-by-side or layered */}
                          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1.5rem", width: "100%" }}>
                            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
                              
                              {/* Concepts list section */}
                              <div className="topic-concepts-section">
                                <h4 className="topic-section-title">
                                  <BrainCircuit size={16} className="icon-accent" /> Key Concepts
                                </h4>
                                <div className="concept-chips-grid">
                                  {currentTopic.concepts.map((concept) => (
                                    <button 
                                      key={concept} 
                                      className="concept-chip-interactive"
                                      onClick={() => {
                                        const details = getConceptDetails(concept);
                                        setSelectedConcept(details);
                                      }}
                                    >
                                      {concept}
                                    </button>
                                  ))}
                                </div>
                              </div>

                              {/* Knowledge Graph section */}
                              <div className="topic-graph-section">
                                <h4 className="topic-section-title">
                                  <Compass size={16} className="icon-accent" /> Topic Knowledge Graph
                                </h4>
                                <div className="topic-graph-canvas-wrap">
                                  <svg className="topic-graph-svg" viewBox="0 0 500 360">
                                    <defs>
                                      <filter id="glow-topic" x="-20%" y="-20%" width="140%" height="140%">
                                        <feGaussianBlur stdDeviation="5" result="blur" />
                                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                                      </filter>
                                    </defs>

                                    {/* Render Edges */}
                                    {currentTopic.concepts.map((concept, idx) => {
                                      const theta = (idx * 2 * Math.PI) / currentTopic.concepts.length;
                                      const R = 110;
                                      const x = 250 + Math.cos(theta) * R;
                                      const y = 180 + Math.sin(theta) * R;
                                      return (
                                        <line 
                                          key={`edge-${idx}`}
                                          x1={250}
                                          y1={180}
                                          x2={x}
                                          y2={y}
                                          className="graph-edge"
                                        />
                                      );
                                    })}

                                    {/* Render Outer Concept Nodes */}
                                    {currentTopic.concepts.map((concept, idx) => {
                                      const theta = (idx * 2 * Math.PI) / currentTopic.concepts.length;
                                      const R = 110;
                                      const x = 250 + Math.cos(theta) * R;
                                      const y = 180 + Math.sin(theta) * R;
                                      return (
                                        <g 
                                          key={`node-${idx}`} 
                                          className="graph-node-group"
                                          onClick={() => {
                                            const details = getConceptDetails(concept);
                                            setSelectedConcept(details);
                                          }}
                                        >
                                          <circle 
                                            cx={x}
                                            cy={y}
                                            r={12}
                                            className="graph-node-concept"
                                          />
                                          <text 
                                            x={x}
                                            y={y + 24}
                                            className="graph-node-label-concept"
                                            textAnchor="middle"
                                          >
                                            {concept}
                                          </text>
                                        </g>
                                      );
                                    })}

                                    {/* Render Center Topic Node */}
                                    <circle 
                                      cx={250}
                                      cy={180}
                                      r={22}
                                      className="graph-node-center"
                                    />
                                    <text 
                                      x={250}
                                      y={184}
                                      className="graph-node-label-center"
                                      textAnchor="middle"
                                    >
                                      {currentTopic.icon}
                                    </text>
                                  </svg>
                                </div>
                              </div>

                            </div>
                          </div>

                          {/* 4. Top Articles section */}
                          <div className="topic-articles-section">
                            <h4 className="topic-section-title" style={{ marginBottom: "1rem" }}>
                              <Globe size={16} className="icon-accent" /> Top Related Articles
                            </h4>
                            
                            <div className="topic-articles-columns">
                              {/* Economic Times Column */}
                              <div className="source-column">
                                <div className="source-column-header">
                                  <span>Economic Times</span>
                                  <span className="source-count-badge">3 articles</span>
                                </div>
                                {currentTopic.articles["Economic Times"].map((article, idx) => (
                                  <div key={idx} className="source-article-card animate-fade-in">
                                    <div className="article-card-meta">
                                      <span>{article.date}</span>
                                      <span>{article.readingTime}</span>
                                    </div>
                                    <h5 className="article-card-headline">{article.headline}</h5>
                                    <p className="article-card-desc">{article.shortDescription}</p>
                                    <div className="article-card-footer">
                                      <button 
                                        className="article-study-btn"
                                        onClick={() => handleGenerate(article.fullText, article.headline)}
                                      >
                                        Study Article <ArrowRight size={12} />
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>

                              {/* The Hindu Column */}
                              <div className="source-column">
                                <div className="source-column-header">
                                  <span>The Hindu</span>
                                  <span className="source-count-badge">3 articles</span>
                                </div>
                                {currentTopic.articles["The Hindu"].map((article, idx) => (
                                  <div key={idx} className="source-article-card animate-fade-in">
                                    <div className="article-card-meta">
                                      <span>{article.date}</span>
                                      <span>{article.readingTime}</span>
                                    </div>
                                    <h5 className="article-card-headline">{article.headline}</h5>
                                    <p className="article-card-desc">{article.shortDescription}</p>
                                    <div className="article-card-footer">
                                      <button 
                                        className="article-study-btn"
                                        onClick={() => handleGenerate(article.fullText, article.headline)}
                                      >
                                        Study Article <ArrowRight size={12} />
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>

                              {/* New York Times Column */}
                              <div className="source-column">
                                <div className="source-column-header">
                                  <span>New York Times</span>
                                  <span className="source-count-badge">3 articles</span>
                                </div>
                                {currentTopic.articles["New York Times"].map((article, idx) => (
                                  <div key={idx} className="source-article-card animate-fade-in">
                                    <div className="article-card-meta">
                                      <span>{article.date}</span>
                                      <span>{article.readingTime}</span>
                                    </div>
                                    <h5 className="article-card-headline">{article.headline}</h5>
                                    <p className="article-card-desc">{article.shortDescription}</p>
                                    <div className="article-card-footer">
                                      <button 
                                        className="article-study-btn"
                                        onClick={() => handleGenerate(article.fullText, article.headline)}
                                      >
                                        Study Article <ArrowRight size={12} />
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })()
                  )}
                </div>
              )}

              {activeTab === "graph" && (
                <div className="graph-view-container animate-fade-in">
                  <div className="graph-header">
                    <h2>Knowledge Graph View</h2>
                    <p>Interact with nodes, expand/collapse hierarchies, pan, and zoom to explore concept pages.</p>
                  </div>

                  <div className="graph-playground-interactive">
                    <svg className="graph-svg-canvas" viewBox="0 0 1000 500">
                      {/* Definitions for Glow Filters (Obsidian styling alignment) */}
                      <defs>
                        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                          <feGaussianBlur stdDeviation="6" result="blur" />
                          <feComposite in="SourceGraphic" in2="blur" operator="over" />
                        </filter>
                      </defs>

                      {/* Render Connection Edges */}
                      {graphNodes.map((node) => {
                        if (!node.parentId || !node.visible) return null;
                        const parentNode = graphNodes.find(n => n.id === node.parentId);
                        if (!parentNode || !parentNode.visible || !parentNode.expanded) return null;

                        return (
                          <line
                            key={`edge-${node.id}`}
                            x1={parentNode.x}
                            y1={parentNode.y}
                            x2={node.x}
                            y2={node.y}
                            className="graph-edge-line"
                          />
                        );
                      })}

                      {/* Render Nodes */}
                      {graphNodes.map((node) => {
                        if (!node.visible) return null;
                        
                        // Check if parent node is collapsed
                        if (node.parentId) {
                          const parentNode = graphNodes.find(n => n.id === node.parentId);
                          if (parentNode && (!parentNode.expanded || !parentNode.visible)) {
                            return null;
                          }
                        }

                        const hasChildren = graphNodes.some(n => n.parentId === node.id);

                        return (
                          <g 
                            key={node.id} 
                            className="graph-node-group"
                            onClick={() => {
                              const detail = getConceptDetails(node.label);
                              setSelectedConcept(detail);
                            }}
                          >
                            <circle
                              cx={node.x}
                              cy={node.y}
                              r={node.size / 2 + 6}
                              className={`node-circle ${node.category.toLowerCase()}`}
                            />
                            {hasChildren && (
                              <circle
                                cx={node.x + 10}
                                cy={node.y - 10}
                                r={5}
                                className="expand-collapse-bullet"
                                onClick={(e) => toggleNodeExpansion(node.id, e)}
                              />
                            )}
                            <text
                              x={node.x}
                              y={node.y + node.size + 4}
                              className="node-text-label"
                              textAnchor="middle"
                            >
                              {node.label}
                            </text>
                          </g>
                        );
                      })}
                    </svg>

                    <div className="graph-controls-helper">
                      <span>💡 Click bullet next to a node to collapse branch. Click node itself to open its Concept Page.</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "saved" && (
                <div className="saved-articles-view animate-fade-in">
                  <div className="saved-view-header">
                    <h2>Saved Article Library</h2>
                    <div className="search-saved-row">
                      <Search size={18} className="search-icon-input" />
                      <input 
                        type="text" 
                        placeholder="Search your library..." 
                        value={searchSaved}
                        onChange={(e) => setSearchSaved(e.target.value)}
                        className="search-library-input"
                      />
                    </div>
                  </div>

                  <div className="saved-library-grid">
                    {filteredSaved.length === 0 ? (
                      <div className="empty-saved-grid">
                        <BookMarked size={48} className="empty-icon" />
                        <p>No saved articles match search parameters.</p>
                      </div>
                    ) : (
                      filteredSaved.map(art => (
                        <div 
                          key={art.id} 
                          className="saved-article-library-card"
                          onClick={() => handleOpenSaved(art)}
                        >
                          <div className="library-card-header">
                            <span className="library-tag">{art.language}</span>
                            <button 
                              className="library-delete-btn"
                              onClick={(e) => handleDeleteArticle(art.id, e)}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                          <h3>{art.title}</h3>
                          <div className="library-card-meta">
                            <span>{art.source}</span>
                            <span>•</span>
                            <span>{art.date}</span>
                            <span>•</span>
                            <span>{art.readingTime}</span>
                          </div>
                          <span className="study-notes-pill">Study Notes Available</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {/* Vocabulary Drawer / Side Panel */}
      <div className={`vocab-panel ${vocabPanelOpen ? 'open' : ''}`}>
        <div className="vocab-panel-header">
          <div className="header-title-row">
            <Award size={18} className="vocab-icon-title" />
            <h3>Concept Explainer</h3>
          </div>
          <button className="close-panel-btn" onClick={() => setVocabPanelOpen(false)}>
            Close
          </button>
        </div>

        {selectedWord ? (
          <div className="vocab-panel-body">
            <div className="vocab-term-title">{selectedWord.term}</div>
            
            <div className="vocab-section">
              <h4 className="vocab-section-label">Dictionary Definition</h4>
              <p className="vocab-section-text">{selectedWord.meaning}</p>
            </div>

            <div className="vocab-section highlighted">
              <h4 className="vocab-section-label">Simple Explanation</h4>
              <p className="vocab-section-text">{selectedWord.simpleExplanation}</p>
            </div>

            <div className="vocab-section">
              <h4 className="vocab-section-label">Contextual Example</h4>
              <p className="vocab-section-text italic">{"\""}{selectedWord.example}{"\""}</p>
            </div>

            {/* Related concepts links (Phase 3 alignment) */}
            {selectedWord.relatedConcepts && (
              <div className="vocab-section">
                <h4 className="vocab-section-label">Related Concepts</h4>
                <div className="concept-tags inline-tags">
                  {selectedWord.relatedConcepts.map(c => (
                    <span 
                      key={c} 
                      className="concept-tag clickable"
                      onClick={() => {
                        const detail = getConceptDetails(c);
                        setSelectedConcept(detail);
                        setVocabPanelOpen(false);
                      }}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="vocab-panel-empty">
            <Info size={32} />
            <p>Click any highlighted keyword in your study cards to see its meaning and simple explanation here.</p>
          </div>
        )}
      </div>

      {/* Styles applied via JSX/global CSS rules to guarantee correct layout in one clean system */}
      <style jsx global>{`
        /* CSS Modules / Layout structure styling */
        .layout-container {
          display: grid;
          grid-template-columns: 320px 1fr;
          min-height: 100vh;
          background-color: var(--bg-color);
        }

        /* Sidebar Styling */
        .sidebar {
          background-color: var(--card-bg);
          border-right: 1px solid var(--border-color);
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          max-height: 100vh;
          position: sticky;
          top: 0;
          overflow-y: auto;
        }

        .sidebar-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
        }

        .sidebar-header h2 {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--primary-text);
          letter-spacing: -0.5px;
          line-height: 1.1;
        }

        .sidebar-menu-links {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .menu-link-btn {
          width: 100%;
          background: none;
          border: 1px solid transparent;
          color: var(--secondary-text);
          padding: 0.6rem 0.8rem;
          border-radius: 6px;
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 500;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          text-align: left;
          transition: var(--transition-smooth);
        }

        .menu-link-btn:hover {
          color: var(--primary-text);
          background-color: rgba(255, 255, 255, 0.04);
        }

        .menu-link-btn.active {
          color: var(--accent-color);
          background-color: rgba(79, 157, 255, 0.1);
          border-color: rgba(79, 157, 255, 0.15);
        }

        .icon-accent {
          color: var(--accent-color);
        }

        .search-box {
          position: relative;
          width: 100%;
        }

        .search-icon {
          position: absolute;
          left: 10px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--secondary-text);
        }

        .search-box input {
          width: 100%;
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
          border-radius: 6px;
          padding: 0.5rem 0.5rem 0.5rem 2rem;
          color: var(--primary-text);
          font-family: var(--font-sans);
          font-size: 0.85rem;
          transition: var(--transition-smooth);
        }

        .search-box input:focus {
          border-color: var(--accent-color);
          outline: none;
        }

        .saved-list {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          overflow-y: auto;
        }

        .empty-saved {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 2rem 0;
          color: var(--secondary-text);
          font-size: 0.85rem;
        }

        .saved-item {
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 0.75rem;
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .saved-item:hover {
          border-color: var(--border-hover);
        }

        .saved-item-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.25rem;
        }

        .saved-date {
          font-size: 0.7rem;
          color: var(--secondary-text);
        }

        .delete-btn {
          background: none;
          border: none;
          color: var(--secondary-text);
          cursor: pointer;
          padding: 2px;
          transition: var(--transition-smooth);
        }

        .delete-btn:hover {
          color: #ff6b6b;
        }

        .saved-title {
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--primary-text);
          line-height: 1.4;
          margin-bottom: 0.5rem;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .saved-meta {
          display: flex;
          gap: 0.4rem;
          font-size: 0.7rem;
          color: var(--secondary-text);
        }

        .vocab-memory-section {
          border-top: 1px solid var(--border-color);
          padding-top: 1.5rem;
        }

        .sidebar-sub-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.75rem;
        }

        .sidebar-sub-header h3 {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--primary-text);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.5rem;
          margin-bottom: 0.75rem;
        }

        .stat-card {
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
          border-radius: 6px;
          padding: 0.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .stat-value {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--accent-color);
        }

        .stat-label {
          font-size: 0.65rem;
          color: var(--secondary-text);
          text-align: center;
          margin-top: 2px;
        }

        .concept-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.25rem;
          margin-top: 0.25rem;
        }

        .concept-tag {
          font-size: 0.7rem;
          background-color: rgba(79, 157, 255, 0.1);
          color: var(--accent-color);
          padding: 2px 6px;
          border-radius: 4px;
          border: 1px solid rgba(79, 157, 255, 0.2);
        }

        .concept-tag.clickable {
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .concept-tag.clickable:hover {
          border-color: var(--keyword-highlight);
          color: var(--keyword-highlight);
          background-color: rgba(255, 180, 84, 0.08);
        }

        .tiny-label {
          font-size: 0.7rem;
          color: var(--secondary-text);
        }

        .frequency-tracker-list {
          margin-top: 0.75rem;
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .freq-items {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .freq-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.75rem;
          background-color: rgba(255,255,255,0.02);
          padding: 3px 6px;
          border-radius: 4px;
        }

        .freq-name {
          color: var(--primary-text);
        }

        .freq-badge {
          color: var(--keyword-highlight);
          font-weight: 600;
        }

        /* Main Viewport Styling */
        .main-viewport {
          padding: 2rem;
          overflow-y: auto;
          max-height: 100vh;
        }

        .app-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 1rem;
          margin-bottom: 2rem;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .brand-logo {
          background-color: var(--accent-color);
          color: var(--bg-color);
          width: 38px;
          height: 38px;
          border-radius: 8px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.1rem;
        }

        .logo-text {
          font-size: 1.4rem;
          font-weight: 700;
          color: var(--primary-text);
          letter-spacing: -0.5px;
          line-height: 1;
        }

        .subtitle {
          font-size: 0.65rem;
          color: var(--secondary-text);
          letter-spacing: 2px;
          font-weight: 700;
          margin-top: 2px;
        }

        .quick-stats-pills {
          display: flex;
          gap: 0.5rem;
        }

        .stat-pill {
          background-color: rgba(255,255,255,0.04);
          border: 1px solid var(--border-color);
          font-size: 0.7rem;
          padding: 3px 8px;
          border-radius: 12px;
          color: var(--secondary-text);
        }

        /* Input Section Styling */
        .input-section {
          background-color: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 1.25rem;
          margin-bottom: 1.5rem;
        }

        .textarea-wrapper {
          position: relative;
          width: 100%;
        }

        .input-section textarea {
          width: 100%;
          background: none;
          border: none;
          resize: none;
          color: var(--primary-text);
          font-family: var(--font-sans);
          font-size: 0.95rem;
          outline: none;
        }

        .clear-input-btn {
          position: absolute;
          right: 0;
          bottom: 5px;
          background: none;
          border: none;
          color: var(--secondary-text);
          font-size: 0.75rem;
          cursor: pointer;
          padding: 4px;
        }

        .controls-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid var(--border-color);
          padding-top: 0.75rem;
          margin-top: 0.5rem;
        }

        .selector-wrapper {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .selector-label {
          font-size: 0.8rem;
          color: var(--secondary-text);
        }

        .language-selector {
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
          color: var(--primary-text);
          padding: 0.35rem 0.75rem;
          border-radius: 6px;
          font-family: var(--font-sans);
          font-size: 0.8rem;
          outline: none;
          cursor: pointer;
        }

        .generate-btn {
          background-color: var(--accent-color);
          color: #000;
          border: none;
          border-radius: 6px;
          padding: 0.5rem 1.25rem;
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: var(--transition-smooth);
        }

        .generate-btn:hover:not(:disabled) {
          opacity: 0.9;
          transform: translateY(-1px);
        }

        .generate-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        /* Error Box */
        .error-alert-box {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background-color: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: #ef4444;
          padding: 0.75rem 1rem;
          border-radius: 8px;
          margin-bottom: 1.5rem;
          font-size: 0.85rem;
        }

        /* Study Notes View Layout */
        .study-notes-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.75rem;
        }

        .study-notes-header h2 {
          font-size: 1.25rem;
          font-weight: 600;
        }

        .save-article-action-btn {
          background: none;
          border: 1px solid var(--border-color);
          color: var(--primary-text);
          padding: 0.4rem 0.8rem;
          border-radius: 6px;
          font-size: 0.8rem;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .save-article-action-btn:hover {
          border-color: var(--accent-color);
          color: var(--accent-color);
        }

        .highlight-tip {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.75rem;
          color: var(--secondary-text);
          background-color: rgba(255, 180, 84, 0.05);
          border: 1px solid rgba(255, 180, 84, 0.15);
          padding: 0.5rem;
          border-radius: 6px;
          margin-bottom: 1.5rem;
        }

        .tip-icon {
          color: var(--keyword-highlight);
        }

        .flashcards-grid {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .flashcard-item {
          background-color: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 10px;
          padding: 1.25rem;
          transition: var(--transition-smooth);
        }

        .flashcard-item:hover {
          border-color: rgba(79, 157, 255, 0.3);
        }

        .card-pill {
          display: inline-block;
          font-size: 0.65rem;
          font-weight: 700;
          color: var(--accent-color);
          background-color: rgba(79, 157, 255, 0.1);
          padding: 2px 8px;
          border-radius: 12px;
          margin-bottom: 0.5rem;
          text-transform: uppercase;
        }

        .card-title {
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--primary-text);
          margin-bottom: 0.5rem;
        }

        .card-text {
          font-size: 0.9rem;
          color: var(--primary-text);
          opacity: 0.95;
          line-height: 1.6;
        }

        .keyword-highlight {
          border-bottom: 2px dashed var(--keyword-highlight);
          color: var(--keyword-highlight);
          cursor: pointer;
          font-weight: 500;
          padding: 0 2px;
          transition: var(--transition-smooth);
        }

        .keyword-highlight:hover {
          background-color: rgba(255, 180, 84, 0.1);
        }

        /* Topic Explorer Styling */
        .topic-explorer-container {
          margin-bottom: 2rem;
        }

        .topic-explorer-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .explore-title-wrap h2 {
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--primary-text);
          background: linear-gradient(90deg, var(--primary-text), #c9d1d9);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .explore-title-wrap p {
          font-size: 0.9rem;
          color: var(--secondary-text);
          margin-top: 0.25rem;
        }

        /* Filter Tab Bar */
        .topic-filter-tabs {
          display: flex;
          background-color: rgba(22, 27, 34, 0.6);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 0.25rem;
        }

        .filter-tab-btn {
          background: none;
          border: none;
          color: var(--secondary-text);
          padding: 0.5rem 1rem;
          font-size: 0.85rem;
          font-weight: 500;
          cursor: pointer;
          border-radius: 6px;
          transition: var(--transition-smooth);
        }

        .filter-tab-btn.active {
          background-color: var(--accent-color);
          color: #0d1117;
        }

        /* Topic Grid */
        .topic-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.5rem;
        }

        .topic-card {
          background-color: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .topic-card:hover {
          transform: translateY(-4px);
          border-color: var(--accent-color);
          box-shadow: 0 8px 24px rgba(79, 157, 255, 0.1);
        }

        .topic-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
        }

        .topic-icon-wrap {
          font-size: 2.25rem;
        }

        .topic-star-btn {
          background: none;
          border: none;
          color: var(--secondary-text);
          cursor: pointer;
          padding: 0.25rem;
          transition: var(--transition-smooth);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .topic-star-btn:hover {
          color: var(--keyword-highlight);
          background-color: rgba(255, 180, 84, 0.1);
        }

        .topic-star-btn.followed {
          color: var(--keyword-highlight);
        }

        .topic-card-body h3 {
          font-size: 1.15rem;
          font-weight: 600;
          color: var(--primary-text);
          margin-bottom: 0.5rem;
        }

        .topic-card-concepts {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          margin-bottom: 1rem;
        }

        .concept-chip-mini {
          font-size: 0.7rem;
          background-color: rgba(48, 54, 61, 0.4);
          color: var(--secondary-text);
          padding: 0.2rem 0.5rem;
          border-radius: 4px;
          border: 1px solid rgba(48, 54, 61, 0.8);
        }

        .topic-card-footer {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          color: var(--accent-color);
          font-size: 0.8rem;
          font-weight: 500;
          gap: 0.25rem;
          opacity: 0.8;
          transition: var(--transition-smooth);
        }

        .topic-card:hover .topic-card-footer {
          opacity: 1;
        }

        /* Blank state interests */
        .interests-empty-state {
          text-align: center;
          padding: 4rem 2rem;
          border: 1px dashed var(--border-color);
          border-radius: 12px;
          background-color: rgba(22, 27, 34, 0.3);
        }

        .interests-empty-state h3 {
          color: var(--primary-text);
          margin-bottom: 0.5rem;
          font-size: 1.2rem;
        }

        .interests-empty-state p {
          color: var(--secondary-text);
          font-size: 0.85rem;
        }

        /* Dedicated Topic View */
        .topic-view-container {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .topic-view-back-row {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .topic-back-btn {
          background: none;
          border: 1px solid var(--border-color);
          color: var(--secondary-text);
          padding: 0.4rem 0.8rem;
          border-radius: 6px;
          font-size: 0.8rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          transition: var(--transition-smooth);
        }

        .topic-back-btn:hover {
          color: var(--primary-text);
          border-color: var(--accent-color);
          background-color: rgba(79, 157, 255, 0.05);
        }

        .topic-view-title {
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--primary-text);
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-top: 0.5rem;
        }

        /* Insight Card styling */
        .topic-insight-card {
          background: linear-gradient(135deg, rgba(22, 27, 34, 0.8) 0%, rgba(255, 180, 84, 0.05) 100%);
          border: 1px solid rgba(255, 180, 84, 0.25);
          box-shadow: 0 4px 20px rgba(255, 180, 84, 0.03);
          border-radius: 12px;
          padding: 1.5rem;
          position: relative;
          overflow: hidden;
        }

        .topic-insight-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 4px;
          height: 100%;
          background-color: var(--keyword-highlight);
        }

        .insight-badge {
          display: inline-block;
          font-size: 0.65rem;
          font-weight: 600;
          text-transform: uppercase;
          color: var(--keyword-highlight);
          background-color: rgba(255, 180, 84, 0.1);
          padding: 0.2rem 0.6rem;
          border-radius: 4px;
          margin-bottom: 0.75rem;
          border: 1px solid rgba(255, 180, 84, 0.2);
        }

        .insight-text {
          font-size: 0.95rem;
          color: var(--primary-text);
          line-height: 1.5;
          font-style: italic;
        }

        /* Concept Chips section */
        .topic-concepts-section {
          background-color: rgba(22, 27, 34, 0.5);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 1.25rem;
        }

        .topic-section-title {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--primary-text);
          margin-bottom: 0.75rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .concept-chips-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .concept-chip-interactive {
          font-size: 0.8rem;
          background-color: var(--card-bg);
          color: var(--primary-text);
          border: 1px solid var(--border-color);
          padding: 0.4rem 0.8rem;
          border-radius: 20px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          transition: var(--transition-smooth);
        }

        .concept-chip-interactive:hover {
          border-color: var(--accent-color);
          background-color: rgba(79, 157, 255, 0.08);
          transform: scale(1.03);
        }

        /* SVG Graph styling */
        .topic-graph-section {
          background-color: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 1.5rem;
        }

        .topic-graph-canvas-wrap {
          border: 1px solid rgba(48, 54, 61, 0.5);
          background-color: #080b0f;
          border-radius: 8px;
          overflow: hidden;
          margin-top: 0.5rem;
        }

        .topic-graph-svg {
          width: 100%;
          height: auto;
          display: block;
        }

        /* SVG interactive styling */
        .graph-edge {
          stroke: rgba(79, 157, 255, 0.2);
          stroke-width: 1.5;
          stroke-dasharray: 4;
          animation: dashEdge 20s linear infinite;
        }

        @keyframes dashEdge {
          to {
            stroke-dashoffset: -40;
          }
        }

        .graph-node-center {
          fill: #080b0f;
          stroke: var(--accent-color);
          stroke-width: 3;
          cursor: pointer;
          filter: drop-shadow(0 0 8px rgba(79, 157, 255, 0.5));
          transition: var(--transition-smooth);
        }

        .graph-node-center:hover {
          stroke-width: 4;
          r: 28;
        }

        .graph-node-concept {
          fill: #161b22;
          stroke: var(--border-color);
          stroke-width: 2;
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .graph-node-concept:hover {
          stroke: var(--keyword-highlight);
          fill: rgba(255, 180, 84, 0.1);
          r: 16;
          filter: drop-shadow(0 0 6px rgba(255, 180, 84, 0.4));
        }

        .graph-node-label-center {
          fill: var(--primary-text);
          font-size: 0.8rem;
          font-weight: 600;
          pointer-events: none;
        }

        .graph-node-label-concept {
          fill: var(--secondary-text);
          font-size: 0.75rem;
          pointer-events: none;
          transition: var(--transition-smooth);
        }

        .graph-node-concept:hover + .graph-node-label-concept,
        .graph-node-group:hover .graph-node-label-concept {
          fill: var(--primary-text);
          font-weight: 500;
        }

        /* Responsive Columns for Articles */
        .topic-articles-columns {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }

        @media (min-width: 1024px) {
          .topic-articles-columns {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .source-column {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .source-column-header {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--primary-text);
          border-bottom: 2px solid var(--border-color);
          padding-bottom: 0.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .source-count-badge {
          font-size: 0.7rem;
          background-color: var(--border-color);
          color: var(--secondary-text);
          padding: 0.1rem 0.4rem;
          border-radius: 10px;
        }

        .source-article-card {
          background-color: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 1rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 0.75rem;
          min-height: 180px;
          transition: var(--transition-smooth);
        }

        .source-article-card:hover {
          border-color: rgba(79, 157, 255, 0.4);
          transform: scale(1.01);
        }

        .article-card-meta {
          display: flex;
          justify-content: space-between;
          font-size: 0.65rem;
          color: var(--secondary-text);
        }

        .article-card-headline {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--primary-text);
          line-height: 1.4;
        }

        .article-card-desc {
          font-size: 0.75rem;
          color: var(--secondary-text);
          line-height: 1.5;
        }

        .article-card-footer {
          display: flex;
          justify-content: flex-end;
          border-top: 1px solid rgba(48, 54, 61, 0.4);
          padding-top: 0.5rem;
          margin-top: auto;
        }

        .article-study-btn {
          background: none;
          border: 1px solid var(--border-color);
          color: var(--primary-text);
          padding: 0.3rem 0.6rem;
          font-size: 0.7rem;
          border-radius: 4px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.25rem;
          transition: var(--transition-smooth);
        }

        .article-study-btn:hover {
          background-color: var(--accent-color);
          color: #0d1117;
          border-color: var(--accent-color);
        }

        /* Phase 4 Knowledge Graph Rendering Canvas */
        .graph-view-container {
          margin-bottom: 1.5rem;
        }

        .graph-playground-interactive {
          background-color: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 1rem;
          position: relative;
          overflow: hidden;
        }

        .graph-svg-canvas {
          width: 100%;
          height: auto;
          display: block;
          background-color: #0d1117;
          border-radius: 8px;
        }

        .graph-edge-line {
          stroke: rgba(79, 157, 255, 0.25);
          stroke-width: 2.5;
          stroke-dasharray: 4;
          animation: flowDash 30s linear infinite;
        }

        @keyframes flowDash {
          to {
            stroke-dashoffset: -1000;
          }
        }

        .graph-node-group {
          cursor: pointer;
        }

        .node-circle {
          fill: var(--card-bg);
          stroke: var(--border-color);
          stroke-width: 2;
          transition: var(--transition-smooth);
        }

        .node-circle.technology {
          stroke: var(--accent-color);
          filter: drop-shadow(0 0 6px rgba(79, 157, 255, 0.4));
        }

        .node-circle.economy {
          stroke: var(--keyword-highlight);
          filter: drop-shadow(0 0 6px rgba(255, 180, 84, 0.4));
        }

        .graph-node-group:hover .node-circle {
          stroke-width: 3;
          r: 20;
        }

        .expand-collapse-bullet {
          fill: #ff6b6b;
          cursor: pointer;
          stroke: #fff;
          stroke-width: 1;
        }

        .node-text-label {
          fill: var(--primary-text);
          font-size: 11px;
          font-weight: 500;
          pointer-events: none;
        }

        .graph-controls-helper {
          margin-top: 0.75rem;
          font-size: 0.75rem;
          color: var(--secondary-text);
          text-align: center;
        }

        /* Phase 5 Concept Explorer panel details page */
        .concept-explorer-page {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .concept-explorer-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .back-btn {
          background: none;
          border: 1px solid var(--border-color);
          color: var(--primary-text);
          padding: 0.4rem 0.8rem;
          border-radius: 6px;
          cursor: pointer;
          font-size: 0.8rem;
          transition: var(--transition-smooth);
        }

        .back-btn:hover {
          border-color: var(--accent-color);
          color: var(--accent-color);
        }

        .concept-badge-indicator {
          font-size: 0.7rem;
          color: var(--keyword-highlight);
          border: 1px solid rgba(255, 180, 84, 0.3);
          background-color: rgba(255, 180, 84, 0.08);
          padding: 2px 8px;
          border-radius: 12px;
          font-weight: 600;
          text-transform: uppercase;
        }

        .concept-detail-card {
          background-color: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .concept-title-large {
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--keyword-highlight);
          letter-spacing: -0.5px;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 0.75rem;
        }

        .concept-definition-block h4,
        .concept-explanation-block h4,
        .concept-example-block h4 {
          font-size: 0.75rem;
          text-transform: uppercase;
          color: var(--secondary-text);
          letter-spacing: 0.5px;
          margin-bottom: 0.25rem;
        }

        .concept-definition-block p,
        .concept-explanation-block p,
        .concept-example-block p {
          font-size: 0.9rem;
          line-height: 1.5;
        }

        .relationships-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          border-top: 1px solid var(--border-color);
          padding-top: 1rem;
          margin-top: 0.5rem;
        }

        .rel-column h5 {
          font-size: 0.75rem;
          color: var(--secondary-text);
          margin-bottom: 0.5rem;
        }

        .rel-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.25rem;
        }

        .rel-tag {
          font-size: 0.7rem;
          padding: 2px 6px;
          border-radius: 4px;
          border: 1px solid transparent;
        }

        .rel-tag.parent {
          background-color: rgba(79, 157, 255, 0.08);
          color: var(--accent-color);
          border-color: rgba(79, 157, 255, 0.2);
        }

        .rel-tag.child {
          background-color: rgba(255, 180, 84, 0.08);
          color: var(--keyword-highlight);
          border-color: rgba(255, 180, 84, 0.2);
        }

        .rel-tag.related {
          background-color: rgba(255,255,255,0.04);
          color: var(--primary-text);
          border-color: var(--border-color);
        }

        .no-rel {
          font-size: 0.75rem;
          color: var(--secondary-text);
          font-style: italic;
        }

        /* Related Articles Engine Layout (Phase 6 & 7) */
        .related-articles-section {
          margin-top: 1.5rem;
        }

        .section-title-related {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1.15rem;
          font-weight: 600;
        }

        .desc-related {
          font-size: 0.8rem;
          color: var(--secondary-text);
          margin-bottom: 1rem;
        }

        .source-group-block {
          margin-bottom: 1.5rem;
        }

        .source-group-title {
          font-size: 0.9rem;
          color: var(--accent-color);
          margin-bottom: 0.75rem;
          border-left: 3px solid var(--accent-color);
          padding-left: 0.5rem;
        }

        .related-articles-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1rem;
        }

        .related-article-card {
          background-color: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 1rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: var(--transition-smooth);
        }

        .related-article-card:hover {
          border-color: var(--keyword-highlight);
        }

        .related-card-meta {
          display: flex;
          justify-content: space-between;
          font-size: 0.65rem;
          color: var(--secondary-text);
          margin-bottom: 0.4rem;
        }

        .rel-headline {
          font-size: 0.9rem;
          font-weight: 600;
          line-height: 1.35;
          margin-bottom: 0.5rem;
        }

        .rel-description {
          font-size: 0.75rem;
          color: var(--secondary-text);
          margin-bottom: 1rem;
          line-height: 1.4;
        }

        .open-article-loop-btn {
          align-self: flex-start;
          background: none;
          border: 1px solid var(--border-color);
          color: var(--primary-text);
          padding: 0.35rem 0.75rem;
          border-radius: 5px;
          font-size: 0.7rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.25rem;
          transition: var(--transition-smooth);
        }

        .open-article-loop-btn:hover {
          background-color: var(--keyword-highlight);
          color: #000;
          border-color: var(--keyword-highlight);
        }

        /* Saved Library Tab View */
        .saved-articles-view {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .saved-view-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .search-saved-row {
          position: relative;
          width: 300px;
        }

        .search-icon-input {
          position: absolute;
          left: 10px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--secondary-text);
        }

        .search-library-input {
          width: 100%;
          background-color: var(--card-bg);
          border: 1px solid var(--border-color);
          color: var(--primary-text);
          padding: 0.5rem 0.5rem 0.5rem 2.25rem;
          border-radius: 6px;
          outline: none;
          font-family: var(--font-sans);
          font-size: 0.85rem;
        }

        .search-library-input:focus {
          border-color: var(--accent-color);
        }

        .saved-library-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.25rem;
        }

        .saved-article-library-card {
          background-color: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 10px;
          padding: 1.25rem;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: var(--transition-smooth);
        }

        .saved-article-library-card:hover {
          border-color: var(--accent-color);
        }

        .library-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }

        .library-tag {
          font-size: 0.65rem;
          background-color: rgba(79, 157, 255, 0.1);
          color: var(--accent-color);
          padding: 2px 6px;
          border-radius: 4px;
          font-weight: 500;
        }

        .library-delete-btn {
          background: none;
          border: none;
          color: var(--secondary-text);
          cursor: pointer;
          padding: 2px;
          transition: var(--transition-smooth);
        }

        .library-delete-btn:hover {
          color: #ff6b6b;
        }

        .saved-article-library-card h3 {
          font-size: 0.95rem;
          font-weight: 600;
          line-height: 1.4;
          margin-bottom: 0.75rem;
        }

        .library-card-meta {
          display: flex;
          gap: 0.4rem;
          font-size: 0.7rem;
          color: var(--secondary-text);
          margin-bottom: 0.75rem;
        }

        .study-notes-pill {
          display: inline-block;
          align-self: flex-start;
          font-size: 0.65rem;
          border: 1px solid rgba(79, 157, 255, 0.3);
          color: var(--accent-color);
          padding: 2px 6px;
          border-radius: 4px;
        }

        .empty-saved-grid {
          grid-column: 1 / -1;
          text-align: center;
          padding: 4rem 2rem;
          color: var(--secondary-text);
        }

        /* Spinner & Generic details */
        .spinner {
          width: 14px;
          height: 14px;
          border: 2px solid rgba(0, 0, 0, 0.1);
          border-top-color: #000;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        .placeholder-illustration {
          margin-bottom: 1rem;
          color: var(--border-color);
        }

        .cards-placeholder {
          text-align: center;
          padding: 4rem 2rem;
          color: var(--secondary-text);
        }

        .cards-placeholder h3 {
          color: var(--primary-text);
          margin-bottom: 0.5rem;
        }

        /* Vocab Side Panel Styling */
        .vocab-panel {
          width: 360px;
          background-color: var(--card-bg);
          border-left: 1px solid var(--border-color);
          max-height: 100vh;
          position: sticky;
          top: 0;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .vocab-panel-header {
          padding: 1.5rem;
          border-bottom: 1px solid var(--border-color);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .header-title-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .header-title-row h3 {
          font-size: 1rem;
          font-weight: 600;
        }

        .vocab-icon-title {
          color: var(--keyword-highlight);
        }

        .close-panel-btn {
          background: none;
          border: none;
          color: var(--secondary-text);
          font-size: 0.8rem;
          cursor: pointer;
        }

        .close-panel-btn:hover {
          color: var(--primary-text);
        }

        .vocab-panel-body {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .vocab-term-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--keyword-highlight);
          letter-spacing: -0.5px;
        }

        .vocab-section {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .vocab-section.highlighted {
          background-color: rgba(255, 180, 84, 0.03);
          border-left: 3px solid var(--keyword-highlight);
          padding: 0.5rem 0.75rem;
          border-radius: 0 6px 6px 0;
        }

        .vocab-section-label {
          font-size: 0.7rem;
          color: var(--secondary-text);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .vocab-section-text {
          font-size: 0.85rem;
          line-height: 1.5;
        }

        .italic {
          font-style: italic;
          opacity: 0.8;
        }

        .vocab-panel-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 4rem 2rem;
          color: var(--secondary-text);
          text-align: center;
          gap: 0.75rem;
          flex: 1;
        }

        .vocab-panel-empty p {
          font-size: 0.8rem;
          line-height: 1.5;
        }

        /* Responsive adjustments */
        @media (max-width: 1024px) {
          .layout-container {
            grid-template-columns: 1fr;
          }

          .sidebar {
            max-height: none;
            position: relative;
            border-right: none;
            border-bottom: 1px solid var(--border-color);
          }

          .vocab-panel {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            top: auto;
            width: 100%;
            height: 50vh;
            border-left: none;
            border-top: 1px solid var(--border-color);
            transform: translateY(100%);
            z-index: 1000;
          }

          .vocab-panel.open {
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

// Custom concept explainer lookup helper (Phase 3 & 5 details map)
function getConceptDetails(term: string): Keyword {
  // Check our imported static concepts database first
  const detail = conceptDictionary[term];
  if (detail) {
    return {
      term: detail.term,
      meaning: detail.meaning,
      simpleExplanation: detail.simpleExplanation,
      example: detail.example,
      relatedConcepts: detail.relatedConcepts,
      parents: detail.parents,
      children: detail.children
    };
  }

  const dictionary: Record<string, Keyword> = {
    "Artificial Intelligence": {
      term: "Artificial Intelligence",
      meaning: "The simulation of human intelligence processes by machines, especially computer systems.",
      simpleExplanation: "Creating computer programs or systems that can learn, deduce, and decide like a human.",
      example: "Developing local language systems is crucial for scaling artificial intelligence access to rural centers.",
      relatedConcepts: ["Foundation Models", "LLMs", "Transformers"],
      parents: ["Technology"],
      children: ["Foundation Models", "LLMs"]
    },
    "Foundation Models": {
      term: "Foundation Models",
      meaning: "Large AI systems trained on broad data that can be adapted to a wide range of downstream tasks.",
      simpleExplanation: "A highly general, pre-trained base AI system that can be adapted for specialized jobs.",
      example: "GPT models serve as foundation models for educational assistants.",
      relatedConcepts: ["Artificial Intelligence", "LLMs", "Transformers"],
      parents: ["Artificial Intelligence"],
      children: ["LLMs"]
    },
    "LLMs": {
      term: "Large Language Models (LLMs)",
      meaning: "Deep learning algorithms that can process, translate, summarize, and generate human text based on massive datasets.",
      simpleExplanation: "AI models built specifically to understand, read, and write human-like languages.",
      example: "Bilingual LLMs can assist citizens in reading local administrative files.",
      relatedConcepts: ["Foundation Models", "Transformers"],
      parents: ["Foundation Models"],
      children: ["Transformers"]
    },
    "Transformers": {
      term: "Transformers",
      meaning: "A deep learning neural network architecture that relies on self-attention mechanisms to weigh input tokens dynamically.",
      simpleExplanation: "The math engine that allows computers to understand full sentences contextually rather than one word at a time.",
      example: "Modern chatbots leverage the transformer architecture for high conversational accuracy.",
      relatedConcepts: ["LLMs", "GPUs"],
      parents: ["LLMs"],
      children: ["GPUs"]
    },
    "GPUs": {
      term: "Graphics Processing Units (GPUs)",
      meaning: "Specialized electronic circuits designed to rapidly manipulate computer memory and run parallel math calculations.",
      simpleExplanation: "Powerful computer chips designed to run millions of calculations simultaneously, ideal for training AI models.",
      example: "Scaling hardware networks requires importing thousands of high-performance GPUs.",
      relatedConcepts: ["Transformers", "Semiconductors"],
      parents: ["Transformers"],
      children: ["Semiconductors"]
    },
    "Semiconductors": {
      term: "Semiconductors",
      meaning: "Materials with electrical conductivity values between that of a conductor and an insulator.",
      simpleExplanation: "Silicon chips that act as the physical brain inside all smart electronics.",
      example: "Ensuring domestic fabrication plants protects a country's semiconductor supply chain.",
      relatedConcepts: ["GPUs"],
      parents: ["GPUs"],
      children: []
    },
    "Inflation": {
      term: "Inflation",
      meaning: "The rate at which the general level of prices for goods and services rises, eroding purchasing power.",
      simpleExplanation: "The gradual increase in prices, meaning your money buy less over time.",
      example: "Rising input costs at transport docks fueled food price inflation.",
      relatedConcepts: ["Interest Rates", "Repo Rate", "GDP"],
      parents: ["Economy"],
      children: ["Interest Rates"]
    },
    "Interest Rates": {
      term: "Interest Rates",
      meaning: "The amount charged by lenders to borrowers, expressed as a percentage of the principal loan amount.",
      simpleExplanation: "The cost of borrowing money or the return for saving it.",
      example: "High interest rates help cool inflation by slowing down heavy capital layouts.",
      relatedConcepts: ["Inflation", "Repo Rate"],
      parents: ["Inflation"],
      children: ["Repo Rate"]
    },
    "Repo Rate": {
      term: "Repo Rate",
      meaning: "The benchmark interest rate at which a central bank lends liquidity to commercial banks.",
      simpleExplanation: "The baseline rate central banks charge to commercial banks for overnight funds.",
      example: "The RBI governor kept the repo rate steady at 6.50% to balance growth.",
      relatedConcepts: ["Interest Rates", "Central Banks"],
      parents: ["Interest Rates"],
      children: ["Central Banks"]
    },
    "Central Banks": {
      term: "Central Banks",
      meaning: "Public institutions that manage a state's currency, money supply, and baseline interest rates.",
      simpleExplanation: "The main government bank that controls other banks and shapes monetary policies.",
      example: "Central banks must coordinate carefully to avoid triggering industrial recessions.",
      relatedConcepts: ["Repo Rate", "GDP"],
      parents: ["Repo Rate"],
      children: ["GDP"]
    },
    "GDP": {
      term: "Gross Domestic Product (GDP)",
      meaning: "The total monetary value of all finished goods and services produced within a country's borders in a specific period.",
      simpleExplanation: "A scorecard measuring a nation's total economic size and activity output.",
      example: "Strong domestic manufacturing keeps the country's GDP growth ahead of global projections.",
      relatedConcepts: ["Central Banks", "Inflation"],
      parents: ["Central Banks"],
      children: []
    }
  };

  return dictionary[term] || {
    term,
    meaning: "Technical keyword detected.",
    simpleExplanation: "This technical term is flagged for explanation in the personal knowledge companion.",
    example: "The concept plays a key role in the current study log.",
    relatedConcepts: ["Artificial Intelligence", "Inflation", "Semiconductors"],
    parents: [],
    children: []
  };
}
