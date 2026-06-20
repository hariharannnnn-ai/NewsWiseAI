export interface RelatedArticle {
  headline: string;
  source: string;
  date: string;
  shortDescription: string;
  readingTime: string;
  fullText: string;
}

export interface ConceptDetail {
  term: string;
  meaning: string;
  simpleExplanation: string;
  example: string;
  relatedConcepts: string[];
  parents: string[];
  children: string[];
}

export interface TopicData {
  id: string;
  title: string;
  icon: string;
  insight: string;
  concepts: string[];
  articles: {
    "Economic Times": RelatedArticle[];
    "The Hindu": RelatedArticle[];
    "New York Times": RelatedArticle[];
  };
}

export const topicsData: TopicData[] = [
  {
    id: "ai",
    title: "Artificial Intelligence",
    icon: "🧠",
    insight: "Sovereign computing infrastructure will define geopolitical leverage in the next decade as nations fund local foundation models to protect data borders.",
    concepts: ["Neural Networks", "Transformer Models", "GPU Acceleration", "AI Sovereignty", "Deep Learning"],
    articles: {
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
          shortDescription: "Financial institutions deploy advanced transformer-based LLMs to optimize credit analysis systems and customer service desks.",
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
      "New York Times": [
        {
          headline: "Sovereign AI: The New Geopolitical Space Race",
          source: "New York Times",
          date: "June 20, 2026",
          shortDescription: "Nations across the globe race to build their own supercomputers and AI architectures to guarantee computational independence.",
          readingTime: "5 min read",
          fullText: "Governments worldwide are viewing artificial intelligence not just as an economic driver, but as a core pillar of national security. From Tokyo to Paris, public funds are pouring into sovereign supercomputer builds. This trend towards localized compute infrastructure aims to shield national data assets from foreign intelligence platforms and prevent technological monopolies in critical sectors."
        },
        {
          headline: "How Sparse Attention is Cleaning Up Tech's Carbon Footprint",
          source: "New York Times",
          date: "June 14, 2026",
          shortDescription: "Engineers redesign basic neural structures to halve the massive electrical overhead of training deep neural networks.",
          readingTime: "4 min read",
          fullText: "The massive energy demand of data centers has become a primary bottleneck for tech companies. A new mathematical breakthrough in sparse attention mechanisms allows AI models to bypass redundant computations. Early benchmarks show energy consumption drops by half during training runs, providing a promising path forward for sustainable tech infrastructure."
        },
        {
          headline: "The Rise of Local Reasoning Models on Consumer Devices",
          source: "New York Times",
          date: "June 02, 2026",
          shortDescription: "Tech conglomerates focus on shrinking complex logic structures to run natively on smartphones and personal computers.",
          readingTime: "4 min read",
          fullText: "Rather than routing every query to massive cloud servers, the latest consumer devices are utilizing hyper-efficient local reasoning engines. By compressing neural weights, developers allow smartphones to execute logical reasoning natively. This local processing ensures instant response times, operates offline, and guarantees user data never leaves the physical hardware."
        }
      ]
    }
  },
  {
    id: "geopolitics",
    title: "Geopolitics",
    icon: "🌍",
    insight: "The fragmentation of global supply chains is forcing nations to form tight bilateral corridors, effectively ending the era of hyper-globalization.",
    concepts: ["Trade Tariffs", "Supply Chain Risk", "Cyber Warfare", "Sovereign Borders", "Bilateral Pacts"],
    articles: {
      "Economic Times": [
        {
          headline: "Bilateral Trade Corridors Shift Asian Shipping Routes",
          source: "Economic Times",
          date: "June 19, 2026",
          shortDescription: "Bilateral trade corridors replace traditional shipping lanes as regional security alliances dictate economic partnerships.",
          readingTime: "4 min read",
          fullText: "New bilateral trade agreements are reshaping maritime supply networks across East Asia. Fearing shipping disruptions in disputed waters, companies are moving cargo through newly negotiated land corridors and friendly ports. Trade analysts note that these corridors represent a strategic decoupling, where political alignment takes precedence over raw cost efficiency."
        },
        {
          headline: "Tech Transfer Restrictions Impact Local Tech Firms",
          source: "Economic Times",
          date: "June 10, 2026",
          shortDescription: "Regulatory curbs on technology sharing create hurdles for domestic engineering firms dependent on international patents.",
          readingTime: "5 min read",
          fullText: "Recent export control policies implemented by global superpowers are impacting domestic engineering startups. Companies report delays in obtaining licenses for advanced microcontrollers and patent-heavy software tools. Government representatives advise firms to accelerate indigenous R&D to shield themselves from sudden regulatory shocks in the international market."
        },
        {
          headline: "Strategic Minerals Alliance Formed in Southern Hemisphere",
          source: "Economic Times",
          date: "May 22, 2026",
          shortDescription: "A group of mineral-rich nations signs a pact to regulate exports of battery-grade lithium and rare earth elements.",
          readingTime: "3 min read",
          fullText: "In a move to secure fair pricing and domestic processing, five lithium-producing nations have formed a strategic minerals cartel. The alliance will coordinate export quotas and set minimum processing requirements within their borders. The decision is expected to raise production costs for global EV manufacturers but will create local high-paying manufacturing jobs."
        }
      ],
      "The Hindu": [
        {
          headline: "Diplomatic Focus Shifts to Maritime Safety in Indian Ocean",
          source: "The Hindu",
          date: "June 16, 2026",
          shortDescription: "Naval chiefs gather to discuss joint patrolling mechanisms to protect commercial vessels from piracy and drone attacks.",
          readingTime: "4 min read",
          fullText: "The Indian Ocean Security Summit concluded with a joint declaration on collaborative patrolling. Leaders highlighted a dramatic rise in non-state maritime threats, including drone-assisted attacks on commercial cargo. The agreement establishes shared radar networks and coordinated naval response protocols to ensure uninterrupted trade flows through critical bottlenecks."
        },
        {
          headline: "Bilateral Treaties Target Cybersecurity and Infrastructure Safety",
          source: "The Hindu",
          date: "June 07, 2026",
          shortDescription: "Neighboring nations sign a digital defense pact to share threat intelligence and shield critical power grids from cyber threats.",
          readingTime: "4 min read",
          fullText: "A comprehensive digital security treaty has been signed between South Asian neighbors to protect essential infrastructure. The pact creates a dedicated hot-line for sharing real-time telemetry on active server malware. Defense officials noted that cyber threats are increasingly weaponized to disrupt civilian services like power transmission and rail networks during diplomatic standoffs."
        },
        {
          headline: "Border Transit Modernization Speeds Up Trade Corridors",
          source: "The Hindu",
          date: "May 19, 2026",
          shortDescription: "Integrated checkposts and biometric clearances reduce customs clearance delays for land-locked trade routes.",
          readingTime: "3 min read",
          fullText: "A new network of computerized border crossings has opened, cutting transit times by up to 70%. The integration utilizes smart scanners and pre-cleared biometric manifests to process heavy freight trucks. Economists estimate the reduction in border delays will lower retail prices of imported agricultural goods across the sub-continent."
        }
      ],
      "New York Times": [
        {
          headline: "The Redefinition of Sovereignty in the Age of Cloud Empires",
          source: "New York Times",
          date: "June 18, 2026",
          shortDescription: "Nations assert control over physical data locations as digital platforms challenge traditional border jurisdictions.",
          readingTime: "5 min read",
          fullText: "Traditional concepts of territory are clashing with the borderless nature of global cloud services. Governments are enacting strict data localization laws, mandating that information about their citizens remain within physical, sovereign borders. This digital border wall is forcing tech conglomerates to build redundant, regional server networks and navigate complex local compliance frameworks."
        },
        {
          headline: "How Supply Chain Realignment is Remaking the Map",
          source: "New York Times",
          date: "June 11, 2026",
          shortDescription: "Multinationals build redundant factories in friendly nations, giving rise to regional economic hubs.",
          readingTime: "4 min read",
          fullText: "The era of single-source global manufacturing is drawing to a close. Multinational corporations are heavily investing in 'friend-shoring,' shifting production lines to countries that share geopolitical ties. This movement is fueling rapid industrialization in Southeast Asia and Latin America, creating new hubs of economic influence while isolating traditional manufacturing powerhouses."
        },
        {
          headline: "Cyber Alliances Emerge to Counter Infrastructure Threats",
          source: "New York Times",
          date: "May 30, 2026",
          shortDescription: "Western allies establish a unified defense protocols to counter sophisticated cyber warfare campaigns against public services.",
          readingTime: "5 min read",
          fullText: "In response to increasing attacks on municipal water systems and electricity networks, a coalition of nations has formed a cyber defense shield. The alliance coordinates offensive counter-measures and shares defensive signatures. Officials warn that cyber warfare has graduated from intellectual property theft to active, kinetic disruption of vital public infrastructure."
        }
      ]
    }
  },
  {
    id: "economy",
    title: "Economy & Markets",
    icon: "📈",
    insight: "Persistent core inflation driven by supply-side shocks has forced central banks to keep interest rates elevated, reshaping corporate debt financing globally.",
    concepts: ["Inflation Pressure", "Interest Rates", "Repo Rate Adjustments", "GDP Projections", "Bond Yields"],
    articles: {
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
      "New York Times": [
        {
          headline: "US Core Inflation Eases Slightly, Opening Door for Rate Cut",
          source: "New York Times",
          date: "June 15, 2026",
          shortDescription: "Consumer price index data shows mild decline, prompting global markets to expect interest rate relief by autumn.",
          readingTime: "4 min read",
          fullText: "The US Consumer Price Index showed inflation slowing to an annual rate of 3.1% last month. The core index, which excludes food and energy, also cooled. Analysts expect the Federal Reserve to implement its first interest rate cut in years soon. Global stock markets reacted positively to the news, projecting lower international borrowing costs."
        },
        {
          headline: "Global GDP Growth Faces Headwinds as Monetary Tightening Bites",
          source: "New York Times",
          date: "June 08, 2026",
          shortDescription: "IMF warns of sluggish global trade and business investments as borrowing costs stay elevated across major economies.",
          readingTime: "5 min read",
          fullText: "The International Monetary Fund warned that global economic growth is slowing. High interest rates, designed to cool inflation, have reduced business investments and consumer spending. While systemic banking failures have been avoided, the IMF advises countries to implement structural reforms to boost productivity rather than relying solely on central bank actions."
        },
        {
          headline: "Bond Yields Reach Decade High as Investors Recalibrate Risks",
          source: "New York Times",
          date: "May 20, 2026",
          shortDescription: "Government bond yields climb as market participants brace for a prolonged era of high central bank interest rates.",
          readingTime: "4 min read",
          fullText: "Yields on benchmark 10-year government debt have touched levels not seen in over ten years. Investors are demanding higher yields to hold long-term debt as expectations of rate cuts evaporate. This surge in yields is pushing up borrowing costs for corporations and home buyers alike, forcing a major reassessment of asset valuations across equity and real estate markets."
        }
      ]
    }
  },
  {
    id: "business",
    title: "Business & Finance",
    icon: "💰",
    insight: "Venture capital has pivoted from growth-at-all-costs metrics to positive unit economics, forcing startups to demonstrate near-term profitability to secure funding.",
    concepts: ["Venture Capital", "Corporate Strategy", "SaaS Startups", "IPO Markets", "FinTech Scale"],
    articles: {
      "Economic Times": [
        {
          headline: "Startups Face Funding Squeeze Amid Growth Metrics Pivot",
          source: "Economic Times",
          date: "June 17, 2026",
          shortDescription: "Investors shift capital toward companies showing positive cash flow, leaving high-burn SaaS firms in a bind.",
          readingTime: "4 min read",
          fullText: "Venture capitalists in the domestic ecosystem have significantly raised the bar for late-stage funding. Term sheets are now heavily tied to positive operating margins rather than raw user growth. Startups with high cash burn rates are undergoing major restructurings, cutting marketing budgets and slowing hiring plans to stretch their runways through the funding winter."
        },
        {
          headline: "Corporate Strategy Adapts to Fragmented Digital Markets",
          source: "Economic Times",
          date: "June 11, 2026",
          shortDescription: "Indian conglomerates restructure their technology departments to navigate localized data regulations.",
          readingTime: "5 min read",
          fullText: "Large conglomerates are revamping their corporate roadmaps to account for digital fragmentation. By splitting central database architectures into localized regional clouds, firms comply with changing compliance codes. CEOs emphasize that while redundant data centers increase operational costs, they protect the company from severe legal penalties."
        },
        {
          headline: "FinTech Scale Hindered by Dynamic Compliance Rules",
          source: "Economic Times",
          date: "May 25, 2026",
          shortDescription: "Digital payment platforms adjust operational procedures as the regulator enforces stricter KYC updates.",
          readingTime: "4 min read",
          fullText: "Fintech scale-ups are seeing customer onboarding rates slow down. The central regulator has mandated multi-step physical verification for high-value digital accounts. Payment companies are investing heavily in automated verification technologies, but the sudden compliance shift has increased transaction costs and impacted quarterly revenue projections."
        }
      ],
      "The Hindu": [
        {
          headline: "SaaS Startups Move Beyond Tier-1 Metros for Talent",
          source: "The Hindu",
          date: "June 12, 2026",
          shortDescription: "Lower operational overhead and growing tech talent pools in tier-2 cities attract software development firms.",
          readingTime: "4 min read",
          fullText: "A prominent group of software-as-a-service startups is opening engineering hubs in non-metro cities. Executives note that office rentals are up to 60% cheaper, and talent retention is significantly higher compared to congested tech hubs. Local universities are collaborating with these firms to align their technical syllabi with industrial needs."
        },
        {
          headline: "Institutional Capital Inflow Boosts Local Infrastructure Funds",
          source: "The Hindu",
          date: "June 03, 2026",
          shortDescription: "Pension funds and sovereign wealth vehicles earmark billions for long-term logistics and highway projects.",
          readingTime: "5 min read",
          fullText: "India's infrastructure development sector is receiving a major capital boost. Long-term institutional investors are seeking stable, inflation-hedged yields by purchasing bonds issued by highway developers. Asset managers indicate that structural government guarantees and predictable toll road revenues make these investments highly attractive."
        },
        {
          headline: "Corporate Mergers Face Anti-Trust Scrutiny from Regulator",
          source: "The Hindu",
          date: "May 15, 2026",
          shortDescription: "Competition watchdog reviews proposed alliance in the digital retail sector to protect local brick-and-mortar stores.",
          readingTime: "4 min read",
          fullText: "A major merger proposal between two dominant online retail platforms has been put on hold. The Competition Commission of India announced an in-depth investigation into whether the consolidated firm would indulge in predatory pricing. Trade unions representing small shopkeepers have welcomed the review, demanding fair marketplace rules."
        }
      ],
      "New York Times": [
        {
          headline: "The Great VC Reset: Profitability Takes the Crown",
          source: "New York Times",
          date: "June 19, 2026",
          shortDescription: "Venture capitalists reject growth-first pitches, demanding clear paths to profitability from early-stage founders.",
          readingTime: "5 min read",
          fullText: "For a decade, Silicon Valley operated under a growth-at-all-costs mandate. Today, high interest rates and falling tech valuations have completely inverted that philosophy. Venture firms are ignoring startups that cannot demonstrate clear unit economics. Founders are being forced to scale down growth projections and achieve profitability quickly, leading to a leaner tech ecosystem."
        },
        {
          headline: "SaaS Companies Shift Focus from Acquisition to Retention",
          source: "New York Times",
          date: "June 08, 2026",
          shortDescription: "Software firms slash sales budgets to focus on customer success as corporations trim IT budgets.",
          readingTime: "4 min read",
          fullText: "As corporate clients tighten their belts, enterprise software providers are seeing new sales slow down. In response, SaaS companies are refocusing their corporate strategies on customer retention and expansion. By prioritizing features that offer immediate ROI and enhancing customer service, software vendors aim to lock in recurring revenues."
        },
        {
          headline: "The IPO Bottleneck: Why Tech Giants are Staying Private",
          source: "New York Times",
          date: "May 27, 2026",
          shortDescription: "Dozens of highly valued startups postpone public listings, waiting for stable macroeconomic conditions.",
          readingTime: "4 min read",
          fullText: "Despite pressure from early investors, late-stage tech startups are delaying their public debuts. The IPO window remains tightly shut as public market investors penalize companies with complex corporate governance structures and unproven business models. Startups are instead raising structured debt rounds, preferring to wait out the market volatility."
        }
      ]
    }
  },
  {
    id: "energy",
    title: "Energy",
    icon: "⚡",
    insight: "The transition to clean energy is hitting transmission bottlenecks, making smart grid infrastructure and battery storage the most critical investment areas.",
    concepts: ["Nuclear Fusion", "Solar Photovoltaics", "Smart Grid", "Battery Storage", "Green Hydrogen"],
    articles: {
      "Economic Times": [
        {
          headline: "Grid Transmission Bottlenecks Delay Solar Farm Power Onboarding",
          source: "Economic Times",
          date: "June 18, 2026",
          shortDescription: "Massive solar installations in western deserts await high-voltage transmission lines to connect with industrial hubs.",
          readingTime: "4 min read",
          fullText: "Several gigawatt-scale solar parks are sitting idle due to delays in grid connectivity. Power developers warn that without dedicated high-voltage direct current lines, clean energy generated in remote deserts cannot reach metropolitan centers. The Ministry of Power has fast-tracked contract bidding, but construction is expected to take 18 months."
        },
        {
          headline: "Green Hydrogen Pilot Plants Scale Up in Industrial Corridors",
          source: "Economic Times",
          date: "June 05, 2026",
          shortDescription: "Heavy manufacturing firms partner with state utilities to establish localized electrolyzer grids for green hydrogen.",
          readingTime: "5 min read",
          fullText: "Steel and chemical manufacturers are co-investing in clean hydrogen infrastructure to lower their reliance on coal. The projects use surplus solar energy during peak hours to split water molecules. While early generation costs remain twice that of natural gas, experts predict economies of scale will drive pricing parity by the decade's end."
        },
        {
          headline: "Battery Storage Policy Incentivizes Local Assembly Plants",
          source: "Economic Times",
          date: "May 21, 2026",
          shortDescription: "New tax subsidies encourage grid-scale battery storage assembly to manage power demand volatility.",
          readingTime: "4 min read",
          fullText: "To address supply fluctuations from renewable energy, the government has announced a viability gap funding scheme for grid-scale battery systems. The policy offsets up to 40% of capital costs for plants deploying lithium-iron-phosphate setups. Power utilities plan to deploy these storage arrays near major substations to store peak daytime solar power."
        }
      ],
      "The Hindu": [
        {
          headline: "Rooftop Solar Subsidies See High Uptake in Southern States",
          source: "The Hindu",
          date: "June 13, 2026",
          shortDescription: "Domestic power consumers benefit from simplified net-metering rules and instant financial grant transfers.",
          readingTime: "4 min read",
          fullText: "The residential solar program is reporting record-high registrations. Homeowners are installing roof-mounted panels to reduce their electricity bills, helped by direct bank transfers of state subsidies. Local distribution companies note that distributed solar generation is reducing peak load stress on transmission transformers during hot summer afternoons."
        },
        {
          headline: "Decentralized Biomass Plants Provide Stable Rural Power",
          source: "The Hindu",
          date: "June 04, 2026",
          shortDescription: "Agricultural residue-to-energy projects convert farm waste into clean electricity, cutting down crop burning.",
          readingTime: "5 min read",
          fullText: "Rural cooperatives are adopting small-scale biomass gasification units. The plants purchase crop stubble and agricultural waste from local farmers, burning it cleanly to generate localized electricity. The model prevents seasonal air pollution from stubble burning and provides village grids with stable baseload electricity independent of central grids."
        },
        {
          headline: "Hydro-Electric Storage Reservoirs Fast-Tracked in Mountainous Terrains",
          source: "The Hindu",
          date: "May 18, 2026",
          shortDescription: "Pumped hydro projects act as natural batteries, storing water during solar surplus to release during peak evenings.",
          readingTime: "4 min read",
          fullText: "Environment ministries have cleared three major pumped-storage hydroelectric projects. These setups feature two reservoirs at different elevations. During solar surplus hours, water is pumped to the upper reservoir. At night, the water is released down through turbines, generating electricity to cover the grid's peak load."
        }
      ],
      "New York Times": [
        {
          headline: "The Grid Locked: Why Renewable Energy is Stuck in Limbo",
          source: "New York Times",
          date: "June 17, 2026",
          shortDescription: "Inadequate transmission infrastructure prevents clean energy from replacing coal and gas generation.",
          readingTime: "5 min read",
          fullText: "The clean energy transition is facing a physical barrier: the electrical grid. While billions are spent building solar and wind installations, the transmission lines needed to carry that power from remote windy plains to cities are severely lacking. The backlog of projects waiting for grid connection has grown to historic levels, slowing decarbonization efforts."
        },
        {
          headline: "Nuclear Fusion Achieves New Milestone in Energy Gain",
          source: "New York Times",
          date: "June 09, 2026",
          shortDescription: "Research laboratories report sustained net energy output from experimental magnetic confinement reactors.",
          readingTime: "4 min read",
          fullText: "Physicists at a national ignition facility have achieved a net energy gain using magnetic fusion reactors. By sustaining high-temperature deuterium plasma for over five minutes, the experiment generated more heat than the lasers used to initiate it. While commercial fusion remains decades away, the experiment proves the physics of clean, unlimited baseload energy is viable."
        },
        {
          headline: "The Rush for Grid-Scale Batteries Accelerates",
          source: "New York Times",
          date: "May 25, 2026",
          shortDescription: "Power utilities deploy massive battery installations to prevent blackouts as coal plants shut down.",
          readingTime: "4 min read",
          fullText: "Electric utilities are installing shipping containers filled with lithium-ion batteries next to critical substations. These installations act as giant shock absorbers for the power grid, absorbing excess generation and releasing it instantly when demand spikes. Energy analysts predict battery capacity must grow tenfold to ensure grid stability as fossil-fuel baseline power is phased out."
        }
      ]
    }
  },
  {
    id: "science",
    title: "Science & Space",
    icon: "🔬",
    insight: "Sustained laboratory breakthroughs in room-temperature superconductors and orbital biosignature detection are reshaping the boundaries of astrobiology and applied physics.",
    concepts: ["Astrobiology", "Deep Space Telescopes", "Quantum Computing", "Superconductors", "Gene Editing"],
    articles: {
      "Economic Times": [
        {
          headline: "National Quantum Mission Allocates Funds for Superconducting Qubits",
          source: "Economic Times",
          date: "June 19, 2026",
          shortDescription: "A specialized research laboratory receives funding to build domestic 50-qubit processors utilizing local hardware.",
          readingTime: "4 min read",
          fullText: "The Department of Science and Technology has released a fresh tranche of funding under the National Quantum Mission. The capital is earmarked for developing domestic superconducting qubit architectures. Researchers aim to build a stable system that can run materials simulation models natively, shielding the country's defense laboratories from foreign quantum cloud dependencies."
        },
        {
          headline: "Superconductivity Breakthrough Tested in High-Pressure Chambers",
          source: "Economic Times",
          date: "June 10, 2026",
          shortDescription: "Materials scientists collaborate to verify near-ambient temperature superconducting properties in carbonaceous compounds.",
          readingTime: "5 min read",
          fullText: "A consortium of national institutes has begun validating claims of near-ambient superconductivity. Using diamond anvil cells to exert high pressure on hydride mixtures, researchers observed zero electrical resistance at temperatures close to freezing. While the required pressures remain too high for consumer applications, the results offer a clear map for synthesizing stable chemical compounds."
        },
        {
          headline: "Gene Editing Regulatory Board Simplifies Crop Field Trials",
          source: "Economic Times",
          date: "May 20, 2026",
          shortDescription: "Agricultural scientists receive clearance to test drought-resistant rice variants developed using gene-editing tools.",
          readingTime: "4 min read",
          fullText: "The Department of Biotechnology has streamlined the approval process for gene-edited crop research. Under the new rules, CRISPR-edited plants that do not introduce foreign DNA bypass the multi-year transgenic safety reviews. This policy shift allows researchers to immediately conduct open-field trials on climate-resilient crop varieties."
        }
      ],
      "The Hindu": [
        {
          headline: "Deep Space Telescope Detects Atmospheric Biosignatures",
          source: "The Hindu",
          date: "June 17, 2026",
          shortDescription: "Astrophysicists discover promising signs of water vapor and carbon dioxide in the atmosphere of a nearby super-Earth planet.",
          readingTime: "4 min read",
          fullText: "A consortium of international astronomers using next-generation space telescopes has identified atmospheric biosignatures on exoplanet Kepler-186f. Spectral analysis shows carbon dioxide, methane, and water vapor. These elements hint at active cycles, though researchers warn that geological activity could explain these outputs without biological life. This discovery pushes the boundaries of astrobiology."
        },
        {
          headline: "Gene-Edited Mustard Trials Show High Pest Resistance",
          source: "The Hindu",
          date: "June 08, 2026",
          shortDescription: "Agricultural scientists publish findings from field studies of gene-edited oilseed varieties in northern states.",
          readingTime: "5 min read",
          fullText: "Field trials of gene-edited mustard crops show a 40% reduction in aphid damage without using chemical pesticides. By silencing specific genes responsible for attracting pests, researchers made the plants unappealing to insects. Farmers participating in the pilot reported higher seed yields and reduced cultivation costs, highlighting the potential of biotechnology in domestic farming."
        },
        {
          headline: "Astrobiology Institute Established to Study Extreme Life Forms",
          source: "The Hindu",
          date: "May 25, 2026",
          shortDescription: "A new research facility in Ladakh will analyze microbial life in high-altitude cold deserts to model exoplanet biosignatures.",
          readingTime: "4 min read",
          fullText: "The government has approved a dedicated high-altitude laboratory to study extremophilic bacteria. Located in the cold desert of Ladakh, the facility will isolate microbes that survive under extreme UV radiation and sub-zero temperatures. Scientists aim to use these models to calibrate search parameters for biosignature scanners on upcoming planetary rovers."
        }
      ],
      "New York Times": [
        {
          headline: "Spectral Analysis Confirms Water Vapor on Exoplanet",
          source: "New York Times",
          date: "June 16, 2026",
          shortDescription: "Astronomers find definitive evidence of atmospheric water on a planet in the habitable zone of a red dwarf star.",
          readingTime: "5 min read",
          fullText: "Astronomers have detected clear spectral signatures of water vapor on exoplanet LHS-1140b. The planet, situated within its parent star's habitable zone, is estimated to have a rocky core and a dense atmosphere. The discovery represents the strongest evidence yet of a world capable of supporting liquid oceans, dramatically focusing search parameters in the field of astrobiology."
        },
        {
          headline: "The Superconductivity Race: Verification and Skepticism",
          source: "New York Times",
          date: "June 09, 2026",
          shortDescription: "Laboratories worldwide scramble to replicate high-temperature superconducting claims, reporting mixed results.",
          readingTime: "4 min read",
          fullText: "The scientific community is in a state of high excitement and cautious skepticism over reports of room-temperature superconductivity. While some physics laboratories have confirmed zero resistance at moderate temperatures, others report failure to replicate the structural properties of the target compound. The debate underscores the critical role of peer review and transparent methodology in materials science."
        },
        {
          headline: "CRISPR Therapy for Genetic Blindness Receives Approval",
          source: "New York Times",
          date: "May 26, 2026",
          shortDescription: "Health authorities clear a groundbreaking gene-editing treatment that restores sight by repairing cellular mutations.",
          readingTime: "4 min read",
          fullText: "A pioneering medical treatment using CRISPR gene-editing technology has been approved for clinical use. The therapy directly targets and repairs a genetic mutation responsible for inherited retinal dystrophy. In clinical trials, patients experienced significant improvements in visual acuity. The approval marks a milestone in gene therapy, offering hope for other hereditary conditions."
        }
      ]
    }
  },
  {
    id: "technology",
    title: "Technology",
    icon: "💻",
    insight: "The next wave of compute efficiency is moving to the edge, with custom silicon designs running highly optimized, specialized reasoning models locally.",
    concepts: ["Semiconductor Fabs", "Edge Computing", "Open Source Software", "Cyber Security", "Cloud Infrastructure"],
    articles: {
      "Economic Times": [
        {
          headline: "Neuromorphic Chips Fabricated in New Semiconductor Lab",
          source: "Economic Times",
          date: "June 19, 2026",
          shortDescription: "A local research fab successfully fabricates brain-inspired silicon chips designed to cut AI processing power needs by up to 90%.",
          readingTime: "4 min read",
          fullText: "Mobile hardware manufacturers are heavily investing in neuromorphic semiconductors. These chips mimic the human brain's neural structures, allowing for sparse processing. Instead of activating billions of transistors for a simple task, only the active paths fire. This breakthrough addresses the high energy consumption of LLMs and foundation models, ensuring absolute AI Sovereignty by executing processing tasks purely local on the device."
        },
        {
          headline: "Sovereign Cloud Initiative Earmarks Funding for Local Fabs",
          source: "Economic Times",
          date: "June 08, 2026",
          shortDescription: "Government details plans to subsidize manufacturing plants for specialized security microchips.",
          readingTime: "5 min read",
          fullText: "The IT ministry has announced a new capital subsidy program for semiconductor fabrication plants focusing on hardware security. By manufacturing trusted platform modules and cryptographic chips locally, the government aims to prevent supply chain tampering. Several global hardware giants are discussing joint ventures with local industrial houses."
        },
        {
          headline: "Cybersecurity Framework Mandates Software Bill of Materials",
          source: "Economic Times",
          date: "May 22, 2026",
          shortDescription: "New government regulations require tech vendors to disclose all open-source libraries used in public software.",
          readingTime: "4 min read",
          fullText: "To protect critical infrastructure from supply-chain attacks, the national cybersecurity coordinator has issued new guidelines. All enterprise software vendors supplying public agencies must publish a complete Software Bill of Materials. The registry tracks dependencies down to individual libraries, allowing security teams to quickly identify vulnerable nodes."
        }
      ],
      "The Hindu": [
        {
          headline: "Open-Source Hardware Designs Gain Ground in Local Design Labs",
          source: "The Hindu",
          date: "June 14, 2026",
          shortDescription: "Engineering students and startups adopt open RISC-V architectures to bypass expensive proprietary chip patents.",
          readingTime: "4 min read",
          fullText: "The domestic hardware ecosystem is experiencing a shift towards open-source instruction sets. By utilizing the RISC-V standard, developers can design custom microprocessors without paying licensing fees to international chip firms. Academic institutions are partnering with startups to develop localized variants optimized for IoT devices and smart utility meters."
        },
        {
          headline: "Data Sovereignty Laws Drive Local Cloud Infrastructure Growth",
          source: "The Hindu",
          date: "June 05, 2026",
          shortDescription: "Local data center capacity grows by 30% as international digital platforms lease space to host citizen data.",
          readingTime: "5 min read",
          fullText: "Recent privacy laws mandating local storage of sensitive user records have triggered a building boom for server farms. Property developers in coastal cities are repurposing land for hyperscale data centers, which feature dedicated high-capacity power connections. Industry experts suggest this infrastructure growth will make regional cloud hosting more competitive."
        },
        {
          headline: "Securing the Grid: Defense Labs Test Quantum Key Cryptography",
          source: "The Hindu",
          date: "May 18, 2026",
          shortDescription: "Scientists demonstrate hacker-proof communication links using quantum properties to protect power grid telemetry.",
          readingTime: "4 min read",
          fullText: "State-owned laboratories have successfully tested a quantum key distribution link over a distance of 100 kilometers. The system uses single photons to transmit cryptographic keys. Any attempt to intercept the keys alters the quantum state, alerting security operators. The technology will be deployed to secure communications between nuclear plants and regional control centers."
        }
      ],
      "New York Times": [
        {
          headline: "The RISC-V Revolution: Open Source Challenges Intel and ARM",
          source: "New York Times",
          date: "June 18, 2026",
          shortDescription: "The open instruction set architecture gains massive industry adoption, reshaping the global semiconductor landscape.",
          readingTime: "5 min read",
          fullText: "A quiet revolution is happening in the chip industry. RISC-V, an open-source instruction set architecture, is rapidly gaining ground as tech giants look to reduce dependencies on proprietary designs. By designing custom silicon using RISC-V, companies can optimize chips for specific AI workloads and edge devices without paying heavy royalty fees to ARM or Intel."
        },
        {
          headline: "Edge Computing Gains Dominance as Cloud Costs Skyrocket",
          source: "New York Times",
          date: "June 07, 2026",
          shortDescription: "Companies pull workloads from centralized cloud architectures to process data closer to physical sensors.",
          readingTime: "4 min read",
          fullText: "The cost of transporting and storing petabytes of data in centralized cloud servers is forcing a major architectural shift. Companies are embracing edge computing, deploying small computing nodes directly at factory floors, retail locations, and cellular towers. By filtering and analyzing data locally, businesses reduce bandwidth requirements and latency."
        },
        {
          headline: "The Supply Chain Threat: Hardware Backdoors in Imported Silicon",
          source: "New York Times",
          date: "May 25, 2026",
          shortDescription: "Security researchers warn of hard-to-detect microscopic modifications in critical infrastructure components.",
          readingTime: "5 min read",
          fullText: "Cybersecurity agencies are raising alarms over the potential for microscopic modifications hidden within foreign-made microchips. These 'hardware backdoors,' inserted during the fabrication process, can allow adversaries to bypass software security protocols. The threat is driving a global push for secure domestic fabrication facilities and rigorous chip testing standards."
        }
      ]
    }
  },
  {
    id: "health",
    title: "Health & Medicine",
    icon: "🏥",
    insight: "The integration of AI diagnostics and personalized mRNA therapy is shifting healthcare models from reactive treatment to proactive precision intervention.",
    concepts: ["mRNA Vaccine Tech", "Precision Diagnostics", "Gene Therapy", "Bioinformatics", "Telehealth Systems"],
    articles: {
      "Economic Times": [
        {
          headline: "Bioinformatics Hub Opened to Analyze Regional Cancer Genomes",
          source: "Economic Times",
          date: "June 18, 2026",
          shortDescription: "A new research facility uses high-performance computing to map genetic cancer markers in the local population.",
          readingTime: "4 min read",
          fullText: "The Ministry of Health has inaugurated a national bioinformatics center. The facility will sequence DNA samples from cancer patients to identify regional genetic variations. By analyzing this data, researchers aim to develop targeted therapies that are more effective for the local demographic, moving away from generic, imported drug formulations."
        },
        {
          headline: "Telehealth Platforms Integrate AI Diagnostic Assistants",
          source: "Economic Times",
          date: "June 06, 2026",
          shortDescription: "Digital health networks deploy machine learning tools to prioritize rural patients based on symptom scans.",
          readingTime: "5 min read",
          fullText: "Leading telemedicine operators are adding clinical AI modules to their platforms. The tools ask patients structured questions and analyze uploads of skin rashes or medical reports. The system flags high-risk cases for immediate doctor consultation, reducing wait times at rural health camps and optimizing physician schedules."
        },
        {
          headline: "mRNA Manufacturing Lab Cleared for Vaccine Clinical Trials",
          source: "Economic Times",
          date: "May 20, 2026",
          shortDescription: "A local biotechnology firm receives approval to start trials on a locally designed mRNA vaccine for influenza.",
          readingTime: "4 min read",
          fullText: "Regulatory bodies have given the green light for clinical trials of an indigenous mRNA vaccine. The manufacturer has established a sterile facility capable of rapidly producing custom RNA sequences. The flexibility of this setup allows researchers to adjust the vaccine formula within weeks if new viral strains emerge, securing national health lines."
        }
      ],
      "The Hindu": [
        {
          headline: "Indigenous Cancer Screening Kit Receives Regulatory Nod",
          source: "The Hindu",
          date: "June 15, 2026",
          shortDescription: "Medical startup launches low-cost blood tests that can detect early signs of oral and cervical cancers.",
          readingTime: "4 min read",
          fullText: "The drug regulator has cleared a revolutionary liquid biopsy kit developed by a local medical institute. The test identifies micro-RNA markers shed by tumor cells into the bloodstream. Priced at a fraction of standard scanning costs, the screening kit will be rolled out across district hospitals, enabling early-stage detection and reducing cancer mortality rates."
        },
        {
          headline: "Telemedicine Networks Bridge Rural Doctor Availability Gap",
          source: "The Hindu",
          date: "June 05, 2026",
          shortDescription: "Government-operated health centers connect primary care clinics with specialist doctors in urban teaching hospitals.",
          readingTime: "5 min read",
          fullText: "A national digital consultation portal has successfully processed its one-millionth rural appointment. The platform connects village nurses with cardiologists and neurologists in major cities. Using connected diagnostic devices, specialists can monitor patient vitals in real time, eliminating the need for rural patients to travel hundreds of kilometers for checkups."
        },
        {
          headline: "Gene Therapy Trials Target Inherited Blood Disorders",
          source: "The Hindu",
          date: "May 19, 2026",
          shortDescription: "Medical researchers report successful cellular correction in early trials for thalassemia patients.",
          readingTime: "4 min read",
          fullText: "Hematologists at a premier medical academy have begun clinical trials using gene therapy to correct thalassemia. The treatment involves extracting patient stem cells, correcting the defective gene in a laboratory, and re-infusing the cells. Early patient monitors show sustained production of healthy red blood cells, indicating a potential lifetime cure."
        }
      ],
      "New York Times": [
        {
          headline: "Personalized mRNA Cancer Vaccines Show Promising Results",
          source: "New York Times",
          date: "June 17, 2026",
          shortDescription: "Clinical trials reveal high success rates in preventing tumor recurrence using custom-designed vaccine injections.",
          readingTime: "5 min read",
          fullText: "Oncologists are reporting a breakthrough in cancer therapy using personalized mRNA vaccines. By sequencing a patient's tumor and creating a vaccine targeting its unique mutations, the treatment trains the immune system to hunt down remaining cancer cells. The clinical trial data shows a dramatic drop in recurrence rates for melanoma and lung cancer patients."
        },
        {
          headline: "Precision Diagnostics: The Integration of AI in Pathology Labs",
          source: "New York Times",
          date: "June 08, 2026",
          shortDescription: "Machine learning algorithms out-perform human pathologists in detecting early-stage cell mutations.",
          readingTime: "4 min read",
          fullText: "The field of pathology is undergoing a major digital transformation. Diagnostic laboratories are deploying AI systems that analyze digital biopsy slides. The algorithms, trained on millions of tissue samples, can detect subtle cellular mutations that human eyes might miss. Pathologists emphasize that the AI acts as a reliable assistant, reducing diagnostic errors."
        },
        {
          headline: "The Gene Editing Dilemma: FDA Clears First In-Vivo Therapy",
          source: "New York Times",
          date: "May 22, 2026",
          shortDescription: "Health regulators approve a treatment that edits DNA directly inside the human body to cure liver diseases.",
          readingTime: "5 min read",
          fullText: "In a historic decision, the FDA has approved the first therapy that performs genetic editing directly inside a patient's body. The treatment uses lipid nanoparticles to deliver gene-editing machinery to the liver, turning off a gene responsible for producing toxic proteins. The approval opens the door for a new generation of single-dose cures for genetic disorders."
        }
      ]
    }
  },
  {
    id: "climate",
    title: "Climate & Environment",
    icon: "🌱",
    insight: "The expansion of direct-air carbon capture and global biodiversity registries is creating a measurable, transparent market for ecological conservation.",
    concepts: ["Carbon Capture", "Renewable Mandates", "Global Warming", "Biodiversity Loss", "De-carbonization"],
    articles: {
      "Economic Times": [
        {
          headline: "Industrial Clusters Mandated to Offset Carbon Footprints",
          source: "Economic Times",
          date: "June 19, 2026",
          shortDescription: "New environment ministry rules force heavy manufacturing hubs to invest in verified carbon forestry credits.",
          readingTime: "4 min read",
          fullText: "To achieve national net-zero goals, the government has introduced a mandatory carbon offset policy for energy-intensive factories. Steel, cement, and petrochemical plants must purchase carbon credits from certified ecological projects. The policy has triggered a surge in commercial afforestation programs and created a new market for sustainable agroforestry."
        },
        {
          headline: "Renewable Energy Mandates Target Commercial Buildings",
          source: "Economic Times",
          date: "June 08, 2026",
          shortDescription: "Urban planning boards require new shopping malls and office towers to generate 20% of their power on-site.",
          readingTime: "5 min read",
          fullText: "Urban local bodies are updating building codes to make solar roofs mandatory for large commercial complexes. Projects failing to integrate solar installations will face high property tax surcharges. Real estate developers are partnering with clean energy providers to install high-efficiency panels and battery storage systems, driving urban solar capacity."
        },
        {
          headline: "Carbon Capture Technology Deployed in Coal Power Plants",
          source: "Economic Times",
          date: "May 26, 2026",
          shortDescription: "A state utility installs a post-combustion carbon scrubbers at a thermal power plant to test capture efficiency.",
          readingTime: "4 min read",
          fullText: "A pilot carbon capture system has gone online at a major thermal power station. The facility uses amine solvents to trap carbon dioxide from flue gases. The captured gas is compressed and sold to local beverage and fertilizer manufacturing plants. While the setup consumes significant energy, developers hope to optimize the process for commercial rollout."
        }
      ],
      "The Hindu": [
        {
          headline: "Climate Shifts Alter Agricultural Seed Sowing Schedules",
          source: "The Hindu",
          date: "June 15, 2026",
          shortDescription: "Monsoon delays and intense heatwaves force farmers to adopt early-maturing crop variants in dry regions.",
          readingTime: "4 min read",
          fullText: "Changing weather patterns are disrupting traditional farming calendars. Agricultural universities are advising farmers to delay rice sowing by two weeks to align with shifting monsoons. Extension services are distributing seeds of drought-tolerant and heat-resistant crops to prevent widespread crop losses during prolonged dry spells in central agricultural belts."
        },
        {
          headline: "Local Reforestation Programs Restore Degraded Forest Zones",
          source: "The Hindu",
          date: "June 07, 2026",
          shortDescription: "Community-led initiatives replant native tree species to rebuild micro-climates and protect soil stability.",
          readingTime: "5 min read",
          fullText: "Villagers in hilly regions are reclaiming barren slopes by planting native broad-leaf trees. The community-led forestry project aims to restore natural springs and prevent soil erosion. Forest department sensors show a recovery in local groundwater tables and a return of native bird species, demonstrating the effectiveness of decentralized conservation models."
        },
        {
          headline: "Biodiversity Registry Maps Rare Flora and Fauna Species",
          source: "The Hindu",
          date: "May 20, 2026",
          shortDescription: "Environmentalists collaborate with schools to document local ecosystems on a public digital ledger.",
          readingTime: "4 min read",
          fullText: "A community-led digital mapping project has cataloged over 2,000 native plant and animal species in wetlands. Using a mobile app, volunteers record geotagged photographs of flora and fauna. The registry acts as a database for urban planners, preventing high-impact infrastructure builds from cutting through sensitive ecological niches."
        }
      ],
      "New York Times": [
        {
          headline: "Direct Air Capture Facilities Scale Up in Iceland",
          source: "New York Times",
          date: "June 18, 2026",
          shortDescription: "A new geothermal-powered carbon capture facility begins storing thousands of tons of atmospheric carbon dioxide underground.",
          readingTime: "5 min read",
          fullText: "A new direct air capture plant has commenced commercial operations. Powered entirely by clean geothermal heat, the facility sucks carbon dioxide from the air and dissolves it in water, injecting it deep into basalt rock formations where it mineralizes into stone. The project is backed by tech conglomerates buying carbon removal offsets to meet zero-carbon targets."
        },
        {
          headline: "Global Warming Exceeds Estimates, Accelerating Policy Actions",
          source: "New York Times",
          date: "June 10, 2026",
          shortDescription: "Climatologists publish warning models as summer temperatures hit historic peaks, urging immediate emissions cuts.",
          readingTime: "4 min read",
          fullText: "A comprehensive UN climate report warns that average global temperatures are rising faster than early models predicted. The report details accelerated glacial melting and intense extreme weather events. In response, coalition governments are fast-tracking legislation to phase out coal subsidies and raise carbon tax rates on heavy transport fuels."
        },
        {
          headline: "The Biodiversity Accord: Nations Agree on Conservation Targets",
          source: "New York Times",
          date: "May 22, 2026",
          shortDescription: "Global leaders sign a treaty to protect 30% of land and marine ecosystems by the middle of the century.",
          readingTime: "4 min read",
          fullText: "At a global biodiversity summit, representatives from over 150 countries signed a binding agreement to halt ecosystem loss. The treaty establishes protected marine zones and restricts industrial activities in old-growth forests. The accord also creates a multilateral fund to help developing nations finance conservation projects and manage wildlife corridors."
        }
      ]
    }
  },
  {
    id: "automotive",
    title: "Automotive & EVs",
    icon: "🚗",
    insight: "The commercialization of solid-state batteries is unlocking 800-mile ranges, ending consumer range anxiety and making traditional internal combustion engines obsolete.",
    concepts: ["Solid-State Batteries", "Autonomous Driving", "EV Charging Networks", "Hydrogen Fuel Cells", "Gigafactories"],
    articles: {
      "Economic Times": [
        {
          headline: "EV Charging Infrastructure Expansion Gets Budget Boost",
          source: "Economic Times",
          date: "June 19, 2026",
          shortDescription: "The transport ministry targets highway charging plazas every 50 kilometers to accelerate electric car sales.",
          readingTime: "4 min read",
          fullText: "The central government has approved a fresh package to expand electric vehicle charging networks along highways. The program subsidizes public charging stations equipped with high-speed DC chargers. Transport planners aim to eliminate highway range anxiety, encouraging long-distance tourist and cargo transport to transition to electric setups."
        },
        {
          headline: "Local EV Manufacturer Commences Solid-State Battery Assembly",
          source: "Economic Times",
          date: "June 09, 2026",
          shortDescription: "A domestic automotive player opens a pilot assembly line for solid-state batteries to power high-end SUVs.",
          readingTime: "5 min read",
          fullText: "An automotive pioneer has announced a technological tie-up to build solid-state batteries locally. Unlike standard lithium-ion packs, solid-state designs use solid electrolytes, eliminating fire risks and boosting energy density. The company claims the upcoming vehicle model will deliver a range of 800 kilometers on a single 15-minute charge."
        },
        {
          headline: "Automotive Ancillaries Shift Focus to Electric Motors",
          source: "Economic Times",
          date: "May 25, 2026",
          shortDescription: "Traditional engine component manufacturers retooled assembly lines to produce copper coils and drive gears for EVs.",
          readingTime: "4 min read",
          fullText: "Auto component manufacturers in major industrial zones are adapting to the EV shift. Factories that previously manufactured exhaust valves and fuel injection systems are installing automated equipment to wind stator coils and machine EV gearboxes. Business owners emphasize that adaptation is essential as passenger car engines transition away from fossil fuels."
        }
      ],
      "The Hindu": [
        {
          headline: "Electric Two-Wheeler Sales Surge in Semi-Urban Markets",
          source: "The Hindu",
          date: "June 14, 2026",
          shortDescription: "High petrol prices and low maintenance costs drive electric scooter adoption in small towns.",
          readingTime: "4 min read",
          fullText: "Sales logs from regional transport offices show a massive surge in electric scooter registrations. Middle-class consumers in tier-3 cities are replacing older petrol vehicles with electric scooters for daily commuting. Dealerships report that long-term savings on fuel bills and simplified maintenance schedules make electric options highly competitive."
        },
        {
          headline: "Public Transport Buses Transition to Electric Fleet in Metros",
          source: "The Hindu",
          date: "June 06, 2026",
          shortDescription: "Municipal corporations retire older diesel buses to deploy noise-free electric public buses.",
          readingTime: "5 min read",
          fullText: "Cities are upgrading their public transit fleets with electric buses funded under clean-air programs. The new vehicles feature regenerative braking and low-floor designs. Passengers report a comfortable, silent travel experience, and municipal departments estimate that running electric buses cuts fuel operating costs by 50% compared to traditional diesel operations."
        },
        {
          headline: "Hydrogen Fuel Cell Commercial Truck Trial Launched",
          source: "The Hindu",
          date: "May 18, 2026",
          shortDescription: "A major logistics firm tests heavy-duty hydrogen trucks for interstate shipping routes.",
          readingTime: "4 min read",
          fullText: "A pilot project assessing clean hydrogen for heavy transport has commenced operations. The interstate trucks carry compressed hydrogen gas, using fuel cells to generate electricity. Logistics planners note that hydrogen is superior to heavy battery packs for long-haul freight due to rapid refueling times and lower vehicle tare weights."
        }
      ],
      "New York Times": [
        {
          headline: "Solid-State Batteries Enter Commercial Passenger Cars",
          source: "New York Times",
          date: "June 16, 2026",
          shortDescription: "Automotive giants begin shipping electric cars with next-generation batteries, doubling driving ranges.",
          readingTime: "5 min read",
          fullText: "The long-awaited solid-state battery revolution has finally hit the commercial market. A major automotive group has begun delivery of passenger sedans equipped with solid-state cells. The technology achieves energy densities that enable driving ranges of up to 800 miles on a single charge. The breakthrough is expected to accelerate the phase-out of internal combustion engines."
        },
        {
          headline: "Autonomous Driving Software Receives Urban Safety Approvals",
          source: "New York Times",
          date: "June 07, 2026",
          shortDescription: "Transport regulators clear hands-free driving software for use on city streets under strict conditions.",
          readingTime: "4 min read",
          fullText: "Safety regulators have approved a leading tech firm's level-4 autonomous driving system for general urban use. The system utilizes a combination of LiDAR, radar, and advanced neural cameras to navigate complex city intersections. Early trials in major metro areas show that autonomous setups are involved in 60% fewer collisions than human drivers."
        },
        {
          headline: "Gigafactories Under Construction to Secure Battery Chains",
          source: "New York Times",
          date: "May 20, 2026",
          shortDescription: "Nations build massive battery manufacturing plants to protect domestic auto production lines from import shocks.",
          readingTime: "5 min read",
          fullText: "A massive construction boom is underway as countries build gigafactories to secure battery supplies. In the US and Europe, governments are providing billions in incentives to build local battery assembly lines. Industry analysts warn that securing access to lithium, cobalt, and nickel remains a major hurdle, prompting automakers to buy stakes directly in mining startups."
        }
      ]
    }
  }
];

export const conceptDictionary: Record<string, ConceptDetail> = {
  // AI Concepts
  "Neural Networks": {
    term: "Neural Networks",
    meaning: "Computing systems modeled after the human brain's network of neurons, designed to recognize patterns and process complex inputs.",
    simpleExplanation: "A computer program that learns to solve problems in a way that mimics how human brain cells connect and learn.",
    example: "Neural networks process thousands of images to identify faces with extreme accuracy.",
    relatedConcepts: ["Deep Learning", "Transformer Models"],
    parents: ["Artificial Intelligence"],
    children: ["Deep Learning"]
  },
  "Transformer Models": {
    term: "Transformer Models",
    meaning: "A deep learning architecture that tracks relationships in sequential data, like words in a sentence, using attention mechanisms.",
    simpleExplanation: "The mathematical design behind modern AI chatbots that lets them understand context and read whole sentences at once.",
    example: "Transformer models power state-of-the-art translation and summary systems.",
    relatedConcepts: ["Neural Networks", "AI Sovereignty"],
    parents: ["Neural Networks"],
    children: []
  },
  "GPU Acceleration": {
    term: "GPU Acceleration",
    meaning: "The use of a graphics processing unit (GPU) together with a CPU to accelerate computer-intensive deep learning computations.",
    simpleExplanation: "Using powerful graphics chips to speed up scientific calculations and AI training instead of standard computer processors.",
    example: "GPU acceleration is essential for training LLMs containing billions of parameters in a reasonable timeframe.",
    relatedConcepts: ["Semiconductor Fabs", "Neural Networks"],
    parents: ["Artificial Intelligence"],
    children: []
  },
  "AI Sovereignty": {
    term: "AI Sovereignty",
    meaning: "A nation's capability to build, run, and host its own AI infrastructure and models to secure data privacy and protect digital borders.",
    simpleExplanation: "A country's independence in creating and controlling its own artificial intelligence tools without relying on foreign companies.",
    example: "Promoting local technology hubs protects national security and achieves AI sovereignty.",
    relatedConcepts: ["Sovereign Borders", "Transformer Models"],
    parents: ["Artificial Intelligence"],
    children: []
  },
  "Deep Learning": {
    term: "Deep Learning",
    meaning: "A subset of machine learning based on artificial neural networks with multiple layers, allowing feature learning from unstructured data.",
    simpleExplanation: "An advanced type of AI that trains computers to think by using layered structures, similar to human brain layers.",
    example: "Deep learning enables self-driving cars to spot obstacles on the road.",
    relatedConcepts: ["Neural Networks", "GPU Acceleration"],
    parents: ["Neural Networks"],
    children: []
  },

  // Geopolitics Concepts
  "Trade Tariffs": {
    term: "Trade Tariffs",
    meaning: "Taxes imposed by a government on imported goods, used as a tool to protect domestic industries and negotiate trade deals.",
    simpleExplanation: "A tax placed on imported goods to make local products cheaper and influence relations with other countries.",
    example: "Higher trade tariffs on steel led to a shift in manufacturing supply lines.",
    relatedConcepts: ["Bilateral Pacts", "Supply Chain Risk"],
    parents: ["Geopolitics"],
    children: []
  },
  "Supply Chain Risk": {
    term: "Supply Chain Risk",
    meaning: "The vulnerability of raw materials and goods distribution networks to disruptions from political events, natural disasters, or conflicts.",
    simpleExplanation: "The danger of your product supply lines breaking down due to global crises or transport issues.",
    example: "Relying on a single shipping lane increases supply chain risk.",
    relatedConcepts: ["Bilateral Pacts", "Trade Tariffs"],
    parents: ["Geopolitics"],
    children: []
  },
  "Cyber Warfare": {
    term: "Cyber Warfare",
    meaning: "State-sponsored computer network attacks aimed at disrupting communication channels, national defense systems, or utility grids.",
    simpleExplanation: "Nations attacking each other's computers and online infrastructure instead of using physical weapons.",
    example: "Cyber warfare has targeted electricity networks to cripple municipal services.",
    relatedConcepts: ["Cyber Security", "Sovereign Borders"],
    parents: ["Geopolitics"],
    children: []
  },
  "Sovereign Borders": {
    term: "Sovereign Borders",
    meaning: "The physical and legal boundaries within which a state exercises absolute authority over people, resources, and digital assets.",
    simpleExplanation: "A nation's defined borders where it has full control over its land, laws, and digital data centers.",
    example: "Data localization laws assert national authority inside sovereign borders.",
    relatedConcepts: ["AI Sovereignty", "Bilateral Pacts"],
    parents: ["Geopolitics"],
    children: []
  },
  "Bilateral Pacts": {
    term: "Bilateral Pacts",
    meaning: "Formal agreements signed between two sovereign nations covering trade, security, or technology sharing rules.",
    simpleExplanation: "A direct deal between two countries to help each other trade or defend themselves.",
    example: "Bilateral pacts between neighboring countries cut transit customs delays.",
    relatedConcepts: ["Trade Tariffs", "Supply Chain Risk"],
    parents: ["Geopolitics"],
    children: []
  },

  // Economy Concepts
  "Inflation Pressure": {
    term: "Inflation Pressure",
    meaning: "Factors that drive up the general level of consumer pricing, such as high demand, supply shocks, or rising input costs.",
    simpleExplanation: "Economic forces that make goods and services more expensive over time.",
    example: "High fuel costs create inflation pressure across retail items.",
    relatedConcepts: ["Interest Rates", "GDP Projections"],
    parents: ["Economy & Markets"],
    children: ["Interest Rates"]
  },
  "Interest Rates": {
    term: "Interest Rates",
    meaning: "The benchmark percentage fee charged by lenders to borrowers for loans, or paid by banks to savers.",
    simpleExplanation: "The cost of borrowing money or the return for saving it in a bank.",
    example: "High interest rates help cool inflation by slowing down heavy capital layouts.",
    relatedConcepts: ["Inflation Pressure", "Repo Rate Adjustments"],
    parents: ["Inflation Pressure"],
    children: ["Repo Rate Adjustments"]
  },
  "Repo Rate Adjustments": {
    term: "Repo Rate Adjustments",
    meaning: "Changes to the baseline benchmark interest rate at which a central bank lends overnight funds to commercial banks.",
    simpleExplanation: "Adjustments to the base rate that central banks charge other banks, which affects all loan rates.",
    example: "The central bank's repo rate adjustments determine the cost of home loans.",
    relatedConcepts: ["Interest Rates", "GDP Projections"],
    parents: ["Interest Rates"],
    children: []
  },
  "GDP Projections": {
    term: "GDP Projections",
    meaning: "Estimated future measures of a country's total economic output, indicating recession or expansion paths.",
    simpleExplanation: "Predictions about whether a country's total economic output will grow or shrink.",
    example: "Strong manufacturing indices boosted the quarterly GDP projections.",
    relatedConcepts: ["Repo Rate Adjustments", "Inflation Pressure"],
    parents: ["Economy & Markets"],
    children: []
  },
  "Bond Yields": {
    term: "Bond Yields",
    meaning: "The rate of return earned by an investor on government or corporate debt securities, reflecting credit risk and rate expectations.",
    simpleExplanation: "The interest rate return that investors get for buying government or company debt bonds.",
    example: "Surging bond yields pushed up borrowing costs for major corporations.",
    relatedConcepts: ["Interest Rates", "Inflation Pressure"],
    parents: ["Economy & Markets"],
    children: []
  },

  // Business Concepts
  "Venture Capital": {
    term: "Venture Capital",
    meaning: "High-risk, private equity funding provided to early-stage, high-potential startups to accelerate scaling.",
    simpleExplanation: "Money invested in young startups by professional firms in exchange for shares in the company.",
    example: "Venture capital shifted its focus from raw growth to unit profitability.",
    relatedConcepts: ["SaaS Startups", "IPO Markets"],
    parents: ["Business & Finance"],
    children: ["SaaS Startups"]
  },
  "Corporate Strategy": {
    term: "Corporate Strategy",
    meaning: "The overarching roadmap developed by a business to achieve long-term objectives, manage resources, and stay competitive.",
    simpleExplanation: "A company's master plan to grow its business, survive competition, and handle regulations.",
    example: "A sound corporate strategy helped the firm navigate digital fragmentation.",
    relatedConcepts: ["Venture Capital", "FinTech Scale"],
    parents: ["Business & Finance"],
    children: []
  },
  "SaaS Startups": {
    term: "SaaS Startups",
    meaning: "Software-as-a-Service startups that build and deliver web-based application software on a recurring subscription model.",
    simpleExplanation: "Software companies that charge users a weekly, monthly, or yearly fee to use their online tools.",
    example: "Many SaaS startups use open-weights models to slash server bills.",
    relatedConcepts: ["Venture Capital", "Corporate Strategy"],
    parents: ["Venture Capital"],
    children: []
  },
  "IPO Markets": {
    term: "IPO Markets",
    meaning: "Initial Public Offering (IPO) markets where private company shares are listed on public stock exchanges for the first time.",
    simpleExplanation: "The process where a private company goes public so regular people can buy its stock on the stock market.",
    example: "Volatile interest rates cooled down the tech IPO markets.",
    relatedConcepts: ["Venture Capital", "Corporate Strategy"],
    parents: ["Business & Finance"],
    children: []
  },
  "FinTech Scale": {
    term: "FinTech Scale",
    meaning: "The expansion phase of financial technology startups deploying software platforms to automate banking and payment processes.",
    simpleExplanation: "The growth of finance-meets-tech companies that digitize banking, credit, and payments.",
    example: "Strict verification laws can slow down fintech scale and onboarding.",
    relatedConcepts: ["Corporate Strategy", "SaaS Startups"],
    parents: ["Business & Finance"],
    children: []
  },

  // Energy Concepts
  "Nuclear Fusion": {
    term: "Nuclear Fusion",
    meaning: "A nuclear reaction in which atomic nuclei fuse to form a heavier nucleus, releasing massive amounts of clean energy.",
    simpleExplanation: "The reaction that powers the sun, which scientists are trying to copy on Earth to create clean, endless power.",
    example: "A net energy gain in a fusion reactor is a massive milestone for physics.",
    relatedConcepts: ["Smart Grid", "Green Hydrogen"],
    parents: ["Energy"],
    children: []
  },
  "Solar Photovoltaics": {
    term: "Solar Photovoltaics",
    meaning: "The direct conversion of sunlight into electrical energy using semiconductor solar cells.",
    simpleExplanation: "Solar panels that convert sunlight directly into electricity.",
    example: "Solar photovoltaics are now the cheapest source of electricity in sunny regions.",
    relatedConcepts: ["Battery Storage", "Smart Grid"],
    parents: ["Energy"],
    children: []
  },
  "Smart Grid": {
    term: "Smart Grid",
    meaning: "An electricity supply network using digital communications to detect and react to local changes in usage.",
    simpleExplanation: "An advanced, computerized power grid that automatically balances electricity supply and demand.",
    example: "A smart grid handles solar fluctuations by routing power dynamically.",
    relatedConcepts: ["Battery Storage", "Solar Photovoltaics"],
    parents: ["Energy"],
    children: ["Battery Storage"]
  },
  "Battery Storage": {
    term: "Battery Storage",
    meaning: "Grid-scale battery systems designed to store excess renewable energy and discharge it during peak demand hours.",
    simpleExplanation: "Huge batteries that store extra wind or solar power to use when the wind stops blowing or the sun sets.",
    example: "Massive battery storage prevents blackouts as coal plants close down.",
    relatedConcepts: ["Smart Grid", "Solar Photovoltaics"],
    parents: ["Smart Grid"],
    children: []
  },
  "Green Hydrogen": {
    term: "Green Hydrogen",
    meaning: "Hydrogen fuel produced by splitting water using electricity generated from renewable solar or wind sources.",
    simpleExplanation: "A clean gas fuel made from water using green solar power, which releases only water vapor when burned.",
    example: "Green hydrogen electrolyzers are starting to replace coal in steel mills.",
    relatedConcepts: ["Nuclear Fusion", "Battery Storage"],
    parents: ["Energy"],
    children: []
  },

  // Science Concepts
  "Astrobiology": {
    term: "Astrobiology",
    meaning: "The study of the origin, evolution, and distribution of life in the universe, including exoplanet biosignatures.",
    simpleExplanation: "The science of looking for life on other planets and studying how life can survive in extreme conditions.",
    example: "Finding methane and carbon dioxide on Kepler-186f is a major boost for astrobiology.",
    relatedConcepts: ["Deep Space Telescopes", "Gene Editing"],
    parents: ["Science & Space"],
    children: []
  },
  "Deep Space Telescopes": {
    term: "Deep Space Telescopes",
    meaning: "Orbital astronomical observation systems designed to detect distant light waves, exoplanet atmospheres, and stellar objects.",
    simpleExplanation: "Super-telescopes in space that look at deep stars, galaxies, and search for atmospheres on distant planets.",
    example: "Deep space telescopes analyze light filtering through alien planet skies.",
    relatedConcepts: ["Astrobiology", "Quantum Computing"],
    parents: ["Science & Space"],
    children: ["Astrobiology"]
  },
  "Quantum Computing": {
    term: "Quantum Computing",
    meaning: "A computing system utilizing the properties of quantum mechanics, such as superposition, to perform calculations.",
    simpleExplanation: "Super-fast computers that use physics particles instead of standard computer bits to run complex simulations.",
    example: "Quantum computing could crack modern passwords and design new drugs.",
    relatedConcepts: ["Superconductors", "Deep Space Telescopes"],
    parents: ["Science & Space"],
    children: []
  },
  "Superconductors": {
    term: "Superconductors",
    meaning: "Materials that exhibit zero electrical resistance when cooled below a critical temperature, permitting lossless power flow.",
    simpleExplanation: "Materials that let electricity flow through them with absolutely zero waste or heat.",
    example: "Finding room-temperature superconductors would revolutionize energy grids and magnet tech.",
    relatedConcepts: ["Quantum Computing", "Semiconductor Fabs"],
    parents: ["Science & Space"],
    children: []
  },
  "Gene Editing": {
    term: "Gene Editing",
    meaning: "The molecular modification of DNA strands in living organisms, utilizing molecular tools like CRISPR to cure mutations.",
    simpleExplanation: "A technology that lets scientists edit DNA sequences in crops, animals, or humans to fix diseases.",
    example: "CRISPR gene editing cured a patient's inherited blindness.",
    relatedConcepts: ["Astrobiology", "mRNA Vaccine Tech"],
    parents: ["Science & Space"],
    children: []
  },

  // Technology Concepts
  "Semiconductor Fabs": {
    term: "Semiconductor Fabs",
    meaning: "Manufacturing facilities (fabrication plants) that print microscopic integrated circuits on silicon wafers.",
    simpleExplanation: "Ultramodern, clean-room factories where microchips are printed onto silicon pieces.",
    example: "Local semiconductor fabs protect a country's supply chain from export blocks.",
    relatedConcepts: ["Edge Computing", "GPU Acceleration"],
    parents: ["Technology"],
    children: ["Edge Computing"]
  },
  "Edge Computing": {
    term: "Edge Computing",
    meaning: "Distributed computing that processes client data at the periphery of the network, close to the data source.",
    simpleExplanation: "Processing data directly on the device (like a phone or factory sensor) instead of sending it to a cloud server.",
    example: "Smart cameras use edge computing to process video without cloud lag.",
    relatedConcepts: ["Semiconductor Fabs", "Cloud Infrastructure"],
    parents: ["Semiconductor Fabs"],
    children: []
  },
  "Open Source Software": {
    term: "Open Source Software",
    meaning: "Software with source code that anyone can inspect, modify, and enhance, published under permissive digital licenses.",
    simpleExplanation: "Free code that anyone can read, change, and share to build tools collaboratively.",
    example: "Open source software frameworks power the vast majority of web infrastructure.",
    relatedConcepts: ["Cloud Infrastructure", "Cyber Security"],
    parents: ["Technology"],
    children: []
  },
  "Cyber Security": {
    term: "Cyber Security",
    meaning: "The practice of protecting servers, networks, mobile devices, and data from malicious digital attacks.",
    simpleExplanation: "Methods and tools used to protect computers and networks from hackers and data theft.",
    example: "Strong cyber security is essential to protect municipal utilities from warfare.",
    relatedConcepts: ["Cyber Warfare", "Open Source Software"],
    parents: ["Technology"],
    children: []
  },
  "Cloud Infrastructure": {
    term: "Cloud Infrastructure",
    meaning: "The hardware and software components, such as servers, storage, and virtualization, that enable cloud computing.",
    simpleExplanation: "Massive networks of remote servers that store data and run applications over the internet.",
    example: "Rising subscription fees are pushing firms to trim their cloud infrastructure spend.",
    relatedConcepts: ["Edge Computing", "Open Source Software"],
    parents: ["Technology"],
    children: []
  },

  // Health Concepts
  "mRNA Vaccine Tech": {
    term: "mRNA Vaccine Tech",
    meaning: "A vaccine technology that uses a copy of messenger RNA (mRNA) to teach the body how to build an immune response to virus cells.",
    simpleExplanation: "Vaccines that send temporary instructions to your body's cells to show them how to fight off viruses.",
    example: "mRNA vaccine tech is being used to build personalized cancer treatments.",
    relatedConcepts: ["Gene Therapy", "Bioinformatics"],
    parents: ["Health & Medicine"],
    children: []
  },
  "Precision Diagnostics": {
    term: "Precision Diagnostics",
    meaning: "The use of advanced genetic testing, molecular analysis, and AI to identify specific sub-types of diseases in individuals.",
    simpleExplanation: "Using DNA tests and AI to pinpoint the exact type of disease a person has, so they get the perfect treatment.",
    example: "Precision diagnostics allows doctors to catch cancer cells from a tiny blood test.",
    relatedConcepts: ["Bioinformatics", "mRNA Vaccine Tech"],
    parents: ["Health & Medicine"],
    children: []
  },
  "Gene Therapy": {
    term: "Gene Therapy",
    meaning: "The introduction, removal, or modification of genetic material inside a patient's cells to cure inherited diseases.",
    simpleExplanation: "Curing diseases by repairing or replacing broken genes inside a patient's body.",
    example: "A single dose of gene therapy cured a patient's inherited liver condition.",
    relatedConcepts: ["Gene Editing", "mRNA Vaccine Tech"],
    parents: ["Health & Medicine"],
    children: []
  },
  "Bioinformatics": {
    term: "Bioinformatics",
    meaning: "The application of computer science and analysis tools to map and understand biological databases, like genome sequences.",
    simpleExplanation: "Using supercomputers to analyze DNA and search for patterns in genetic diseases.",
    example: "A new bioinformatics hub was set up to study regional cancer genetics.",
    relatedConcepts: ["Precision Diagnostics", "Telehealth Systems"],
    parents: ["Health & Medicine"],
    children: ["Precision Diagnostics"]
  },
  "Telehealth Systems": {
    term: "Telehealth Systems",
    meaning: "Digital communication platforms that allow patients to consult with clinical doctors and specialists remotely.",
    simpleExplanation: "Using video apps and smart devices to see a doctor from home or a remote village clinic.",
    example: "Telehealth systems connect rural patients with urban heart specialists instantly.",
    relatedConcepts: ["Bioinformatics", "Precision Diagnostics"],
    parents: ["Health & Medicine"],
    children: []
  },

  // Climate Concepts
  "Carbon Capture": {
    term: "Carbon Capture",
    meaning: "Technology that filters carbon dioxide emissions from factory flue gas or the open air, storing it deep underground.",
    simpleExplanation: "Sucking carbon dioxide out of the air or factory smoke and locking it underground so it doesn't warm the planet.",
    example: "A new geothermal-powered carbon capture facility was turned on in Iceland.",
    relatedConcepts: ["De-carbonization", "Renewable Mandates"],
    parents: ["Climate & Environment"],
    children: []
  },
  "Renewable Mandates": {
    term: "Renewable Mandates",
    meaning: "Government policies requiring utility companies or building developers to generate a percentage of power from green sources.",
    simpleExplanation: "Laws that force power grids or new buildings to use clean energy like solar and wind.",
    example: "State renewable mandates require new towers to generate 20% of their power on-site.",
    relatedConcepts: ["Carbon Capture", "De-carbonization"],
    parents: ["Climate & Environment"],
    children: []
  },
  "Global Warming": {
    term: "Global Warming",
    meaning: "The long-term increase in Earth's average surface temperature, driven by greenhouse gas accumulations in the atmosphere.",
    simpleExplanation: "The heating of the Earth caused by burning coal, gas, and oil, which traps heat in the atmosphere.",
    example: "Rising average temperatures are causing severe heatwaves and monsoons.",
    relatedConcepts: ["Biodiversity Loss", "De-carbonization"],
    parents: ["Climate & Environment"],
    children: ["De-carbonization"]
  },
  "Biodiversity Loss": {
    term: "Biodiversity Loss",
    meaning: "The rapid decline in the variety and population size of plant and animal species due to habitat destruction.",
    simpleExplanation: "The extinction and decline of wild animals and plants caused by human activities.",
    example: "Replanting native forests helps fight local biodiversity loss and restores water levels.",
    relatedConcepts: ["Global Warming", "Biodiversity Loss"],
    parents: ["Climate & Environment"],
    children: []
  },
  "De-carbonization": {
    term: "De-carbonization",
    meaning: "The process of reducing carbon dioxide emissions through the use of zero-emission energy sources and efficient processes.",
    simpleExplanation: "Replacing coal and petrol with green energy to stop releasing carbon into the atmosphere.",
    example: "De-carbonization of heavy transport requires hydrogen fuel or big batteries.",
    relatedConcepts: ["Renewable Mandates", "Carbon Capture"],
    parents: ["Global Warming"],
    children: []
  },

  // Automotive Concepts
  "Solid-State Batteries": {
    term: "Solid-State Batteries",
    meaning: "Next-generation battery cells that use solid electrolytes instead of liquid ones, enhancing safety and energy density.",
    simpleExplanation: "Electric car batteries that use solid materials instead of liquid, allowing them to charge faster and drive twice as far.",
    example: "Vehicles with solid-state batteries can achieve ranges of up to 800 miles.",
    relatedConcepts: ["Gigafactories", "EV Charging Networks"],
    parents: ["Automotive & EVs"],
    children: ["Gigafactories"]
  },
  "Autonomous Driving": {
    term: "Autonomous Driving",
    meaning: "Computer-guided vehicle systems that navigate roads using sensors, cameras, and AI without human intervention.",
    simpleExplanation: "Self-driving cars that navigate roads using smart cameras, lasers, and artificial intelligence.",
    example: "Autonomous driving software has been cleared for public testing in city centers.",
    relatedConcepts: ["Solid-State Batteries", "Smart Vehicles"],
    parents: ["Automotive & EVs"],
    children: []
  },
  "EV Charging Networks": {
    term: "EV Charging Networks",
    meaning: "Infrastructure grids of public charging points that provide electricity to replenish electric vehicle batteries.",
    simpleExplanation: "A network of charging plazas along roads to let electric cars plug in and charge their batteries.",
    example: "A dense EV charging network is essential to encourage electric truck adoption.",
    relatedConcepts: ["Solid-State Batteries", "Gigafactories"],
    parents: ["Automotive & EVs"],
    children: []
  },
  "Hydrogen Fuel Cells": {
    term: "Hydrogen Fuel Cells",
    meaning: "Devices that combine hydrogen and oxygen to generate clean electricity, emitting only pure water vapor.",
    simpleExplanation: "Devices that turn hydrogen gas into electricity to power electric cars and trucks.",
    example: "Hydrogen fuel cells are ideal for heavy freight trucks because they refuel in minutes.",
    relatedConcepts: ["EV Charging Networks", "Gigafactories"],
    parents: ["Automotive & EVs"],
    children: []
  },
  "Gigafactories": {
    term: "Gigafactories",
    meaning: "Massive manufacturing plants that produce lithium-ion or solid-state batteries on a large scale for electric vehicles.",
    simpleExplanation: "Gigantic factories built to mass-produce batteries for electric cars.",
    example: "Building local gigafactories secures a country's battery supply chain.",
    relatedConcepts: ["Solid-State Batteries", "EV Charging Networks"],
    parents: ["Solid-State Batteries"],
    children: []
  }
};
