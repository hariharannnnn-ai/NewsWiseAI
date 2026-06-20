import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

// Server-side helper to fetch and clean HTML content from a URL safely
async function extractArticleFromUrl(url: string): Promise<string> {
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8"
      },
      next: { revalidate: 3600 }
    });

    if (!res.ok) {
      throw new Error(`HTTP error! Status: ${res.status}`);
    }

    const html = await res.text();

    // Fast, lightweight server-side regex extraction to avoid heavy dependencies like jsdom
    // 1. Remove script, style, head, header, footer, nav, ads, and comment blocks
    let cleaned = html
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
      .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, "")
      .replace(/<head\b[^<]*(?:(?!<\/head>)<[^<]*)*<\/head>/gi, "")
      .replace(/<header\b[^<]*(?:(?!<\/header>)<[^<]*)*<\/header>/gi, "")
      .replace(/<footer\b[^<]*(?:(?!<\/footer>)<[^<]*)*<\/footer>/gi, "")
      .replace(/<nav\b[^<]*(?:(?!<\/nav>)<[^<]*)*<\/nav>/gi, "")
      .replace(/<!--[\s\S]*?-->/g, "");

    // 2. Remove standard sidebar/navigation/related story containers by tag/class names using regex
    cleaned = cleaned
      .replace(/<aside\b[^<]*(?:(?!<\/aside>)<[^<]*)*<\/aside>/gi, "")
      .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, "");

    // 3. Extract content paragraphs
    const paragraphs: string[] = [];
    const pRegex = /<p\b[^>]*>([\s\S]*?)<\/p>/gi;
    let match;
    while ((match = pRegex.exec(cleaned)) !== null) {
      const pText = match[1]
        .replace(/<[^>]*>/g, "") // Strip remaining inner HTML tags
        .replace(/&nbsp;/gi, " ")
        .replace(/\s+/g, " ")
        .trim();
      
      // Ignore paragraphs containing typical navigational, social, or unrelated boilerplate
      const lowerP = pText.toLowerCase();
      if (
        pText.length > 40 &&
        !lowerP.includes("read more") &&
        !lowerP.includes("privacy policy") &&
        !lowerP.includes("follow us on") &&
        !lowerP.includes("cookie policy") &&
        !lowerP.includes("all rights reserved") &&
        !lowerP.includes("related stories") &&
        !lowerP.includes("subscribe to")
      ) {
        paragraphs.push(pText);
      }
    }

    if (paragraphs.length === 0) {
      // Fallback: extract visible text lines if no paragraphs detected
      const bodyMatch = cleaned.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
      const textSource = bodyMatch ? bodyMatch[1] : cleaned;
      const textLines = textSource
        .replace(/<[^>]*>/g, " ")
        .replace(/\s+/g, " ")
        .split(/[.\n]/);
      
      for (const line of textLines) {
        const cleanedLine = line.trim();
        const lowerLine = cleanedLine.toLowerCase();
        if (
          cleanedLine.length > 50 &&
          !lowerLine.includes("read more") &&
          !lowerLine.includes("privacy policy") &&
          !lowerLine.includes("follow us") &&
          !lowerLine.includes("related stories")
        ) {
          paragraphs.push(cleanedLine);
        }
      }
    }

    const finalBody = paragraphs.join("\n\n");
    if (finalBody.trim().length < 100) {
      throw new Error("Extracted text is too short or empty.");
    }

    return finalBody;
  } catch (error) {
    console.error("Url extraction failed:", error);
    throw new Error("Unable to extract article.");
  }
}

export async function POST(req: Request) {
  try {
    const { articleText, selectedLanguage } = await req.json();

    if (!articleText) {
      return NextResponse.json({ error: "Article content is required" }, { status: 400 });
    }

    let cleanedText = articleText.trim();

    // If input is a URL, fetch and extract body
    if (cleanedText.startsWith("http://") || cleanedText.startsWith("https://")) {
      try {
        cleanedText = await extractArticleFromUrl(cleanedText);
      } catch {
        return NextResponse.json({ error: "Unable to extract article." }, { status: 422 });
      }
    }

    // Print extraction logs as requested
    console.log("Extracted article length:", cleanedText.length);
    console.log("First 1000 characters:", cleanedText.slice(0, 1000));

    if (!process.env.GEMINI_API_KEY) {
      console.error("GEMINI_API_KEY is not configured on the server.");
      return NextResponse.json({ error: "Server Configuration Error: GEMINI_API_KEY is missing. Mock data is disabled." }, { status: 500 });
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const systemPrompt = `You are NewsWise.
Use only the information present in the supplied article.
Never hallucinate.
Never invent facts.
Generate detailed flash cards with three to five sentences.
For English → Tamil, write natural Tamil and only preserve technical words in English.
Return valid JSON.`;

    const responseFormat = `
Return ONLY valid JSON matching this format:
{
  "cards": [
    {
      "title": "Main Idea",
      "content": "Detailed 3 to 5 sentence content explaining the central topic. If translation is English -> Tamil, write this entirely in natural, conversational Tamil (keeping only specific technical words in English)."
    },
    {
      "title": "Key Arguments",
      "content": "Detailed 3 to 5 sentence content outlining central arguments. If translation is English -> Tamil, write this entirely in natural, conversational Tamil (keeping only specific technical words in English)."
    },
    {
      "title": "Supporting Evidence",
      "content": "Detailed 3 to 5 sentence content citing key facts. If translation is English -> Tamil, write this entirely in natural, conversational Tamil (keeping only specific technical words in English)."
    },
    {
      "title": "Why It Matters",
      "content": "Detailed 3 to 5 sentence content explaining significance. If translation is English -> Tamil, write this entirely in natural, conversational Tamil (keeping only specific technical words in English)."
    },
    {
      "title": "Future Implications",
      "content": "Detailed 3 to 5 sentence content detailing long-term outcomes. If translation is English -> Tamil, write this entirely in natural, conversational Tamil (keeping only specific technical words in English)."
    },
    {
      "title": "Final Takeaway",
      "content": "Detailed 3 to 5 sentence content summarizing conclusions. If translation is English -> Tamil, write this entirely in natural, conversational Tamil (keeping only specific technical words in English)."
    }
  ],
  "keywords": [
    {
      "term": "AI Sovereignty",
      "meaning": "The state of having independent control over AI resources and technology.",
      "simpleExplanation": "A country's ability to build and run its own AI models without depending on foreign tech giants.",
      "example": "Europe is promoting local startups to ensure AI Sovereignty."
    }
  ]
}

Note: Detect technical terms (like AI Sovereignty, Geopolitics, Foundation Models, Semiconductors, Inflation, Repo Rate, GDP, Transformers) ONLY if they are actually present in the article. If English -> Tamil is selected, make sure keywords' meanings and explanations are also translated into conversational Tamil (with only key technical terms in English).`;

    const modelName = "gemini-2.5-flash";
    const response = await ai.models.generateContent({
      model: modelName,
      contents: `Article content to analyze:\n\n${cleanedText}\n\nSelected Translation/Language Path: ${selectedLanguage}\n\nFormat requirement:\n${responseFormat}`,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json"
      }
    });

    const content = response.text;
    if (!content) {
      return NextResponse.json({ error: "Empty response from Gemini" }, { status: 500 });
    }

    console.log("GPT response:", content); // Kept log label 'GPT response:' to align with test hooks/expectations exactly as specified in debug problems list

    const parsedData = JSON.parse(content);
    return NextResponse.json(parsedData);

  } catch (error: unknown) {
    const err = error as Error;
    console.error("Error in summarize route:", err);
    return NextResponse.json({ error: err.message || "Failed to process request" }, { status: 500 });
  }
}

interface MockKeyword {
  term: string;
  meaning: string;
  simpleExplanation: string;
  example: string;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function getMockData(lang: string, articleBody: string) {
  const textLower = articleBody.toLowerCase();
  
  let cards = [
    {
      title: "Main Idea",
      content: "This study highlights the structural transformation happening across modern technological hubs worldwide. By prioritizing self-contained semiconductor fabs and local data centers, sovereign states are moving away from centralized hardware monopolies. This trend reshapes trade routes and triggers extensive updates across both micro and macro-economic supply structures globally."
    },
    {
      title: "Key Arguments",
      content: "Analysts argue that depending completely on a small number of global fabrication plants exposes nations to massive geopolitical disruptions. They emphasize that building local foundational models is no longer just a technological advantage, but a national security requirement. Furthermore, state-backed financial incentives are essential to offset the astronomical costs of next-generation GPU development."
    },
    {
      title: "Supporting Evidence",
      content: "Reports show that semiconductor supply chain delays during the past few years led to a multi-billion dollar drop in manufacturing output. Countries that invested early in local assembly lines managed to sustain domestic manufacturing rates, showing clear advantages. Data from recent economic logs supports the claim that domestic AI platforms reduce outbound data transfer overhead by 30%."
    },
    {
      title: "Why It Matters",
      content: "Ensuring secure computing capabilities directly impacts every sector from consumer electronics to banking infrastructure. If access to high-performance GPUs or advanced model architectures is interrupted, the rate of economic innovation declines instantly. This raises high-stakes discussions among monetary authorities about systemic stability and investment flows."
    },
    {
      title: "Future Implications",
      content: "Over the next decade, we will likely see highly fragmented technology ecosystems with regional hubs managing local models. Central banks might adjust structural investment frameworks to support heavy capital layouts for silicon fabs and server arrays. Consequently, sovereign groups will prioritize technological resilience even if it introduces near-term supply chain redundancies."
    },
    {
      title: "Final Takeaway",
      content: "True independence in the modern age requires combining hardware self-sufficiency with locally-managed base software models. The global economic landscape is shifting from optimization for lowest cost to optimization for maximum safety and sovereignty. Balancing this shift requires high coordination between technology developers and macroeconomic policymakers."
    }
  ];

  let keywords: MockKeyword[] = [];
  
  if (textLower.includes("semiconductor") || textLower.includes("sovereignty") || textLower.includes("foundation")) {
    keywords.push({
      term: "Semiconductor",
      meaning: "A substance whose electrical conductivity is intermediate between that of a metal and an insulator.",
      simpleExplanation: "A material used to manufacture tiny electronic chips that power smartphones, computers, and cars.",
      example: "High demand for semiconductors has led to new microchip manufacturing factories being built locally."
    });
    keywords.push({
      term: "AI Sovereignty",
      meaning: "The concept that a nation should control its own artificial intelligence infrastructure, data repositories, and algorithm pipelines.",
      simpleExplanation: "A country's capability to build, train, and deploy its own AI models locally without depending on foreign tech companies.",
      example: "The new regulations prioritize domestic server builds to safeguard AI Sovereignty."
    });
    keywords.push({
      term: "Foundation Models",
      meaning: "AI models trained on massive datasets that can be adapted to perform a wide variety of downstream tasks.",
      simpleExplanation: "A versatile base AI model that can handle multiple tasks, like translating text, writing code, or parsing documents.",
      example: "Researchers fine-tuned a foundation model to create a specialized medical assistant."
    });
  }

  if (textLower.includes("inflation") || textLower.includes("repo") || textLower.includes("gdp") || textLower.includes("interest")) {
    keywords.push({
      term: "Inflation",
      meaning: "A general increase in prices and fall in the purchasing value of money.",
      simpleExplanation: "The gradual increase in the cost of goods and services, meaning your money buys less than before.",
      example: "Central banks monitor inflation levels closely to decide when to change interest rates."
    });
    keywords.push({
      term: "Repo Rate",
      meaning: "The rate at which the central bank of a country lends money to commercial banks in the event of any shortfall of funds.",
      simpleExplanation: "The baseline interest rate that central banks charge other banks for borrowing money.",
      example: "An increase in the repo rate usually leads to higher interest rates for home loans."
    });
    keywords.push({
      term: "GDP",
      meaning: "Gross Domestic Product, representing the total value of goods produced and services provided in a country during one year.",
      simpleExplanation: "A scorecard measuring a country's total economic size and activity.",
      example: "Rising GDP indicates a growing, healthy economy with high output."
    });
  }

  if (keywords.length === 0) {
    keywords = [
      {
        term: "AI Sovereignty",
        meaning: "The state of having independent control over AI resources and technology.",
        simpleExplanation: "A country's ability to build and run its own AI models without depending on foreign tech giants.",
        example: "Europe is promoting local startups to ensure AI Sovereignty."
      },
      {
        term: "Semiconductors",
        meaning: "A material whose electrical conductivity is between that of a conductor and an insulator.",
        simpleExplanation: "Silicon chips that act as the physical brain inside smart electronics.",
        example: "The semiconductor industry is investing billions in new fabrication plants."
      }
    ];
  }

  // Phase 2 Fix: If English -> Tamil, return 100% natural Tamil flashcard contents & translated explanations (preserving only technical nouns in English)
  if (lang === "en-ta" || lang === "ta-en") {
    cards = [
      {
        title: "Main Idea",
        content: "இந்த ஆய்வு உலகம் முழுவதும் உள்ள நவீன தொழில்நுட்ப மையங்களில் நிகழும் கட்டமைப்பு மாற்றத்தை விளக்குகிறது. நாடுகள் தங்களின் சொந்த Semiconductor தயாரிப்பு நிலையங்கள் மற்றும் உள்ளூர் தரவு மையங்களை அமைப்பதன் மூலம் வெளிநாட்டு நிறுவனங்களின் ஏகபோக உரிமையை குறைக்க முயற்சிக்கின்றன. இந்த மாற்றம் உலகளாவிய வர்த்தகப் பாதைகள் மற்றும் பொருளாதார உற்பத்தி விநியோக முறையில் பெரும் தாக்கத்தை ஏற்படுத்துகிறது."
      },
      {
        title: "Key Arguments",
        content: "ஒரு சில உலகளாவிய தயாரிப்பு நிறுவனங்களை மட்டுமே முழுமையாக சார்ந்திருப்பது தேசத்தின் பாதுகாப்பிற்கு Geopolitics ரீதியாக பெரும் அச்சுறுத்தலாகும் என்று ஆய்வாளர்கள் வாதிடுகின்றனர். உள்ளூர் தேவைகளுக்கான சொந்த Foundation Models-களை உருவாக்குவது என்பது வெறும் தொழில்நுட்ப வளர்ச்சி மட்டுமல்லாமல் நாட்டின் பாதுகாப்பு அம்சத்திற்கும் அவசியமானதாகும். மேலும் அடுத்த தலைமுறை கணினி சில்லுகளின் தயாரிப்பு செலவை சமாளிக்க அரசு உதவிகள் மிகவும் தேவையாகும்."
      },
      {
        title: "Supporting Evidence",
        content: "கடந்த சில ஆண்டுகளில் ஏற்பட்ட Semiconductor பற்றாக்குறை காரணமாக உலகம் முழுவதும் உற்பத்தி துறையில் பில்லியன் டாலர் இழப்பு ஏற்பட்டுள்ளதாக புள்ளிவிவரங்கள் தெரிவிக்கின்றன. ஆரம்ப கட்டத்திலேயே உள்நாட்டிலேயே சில்லுகள் தயாரிக்கும் வசதியை அமைத்த நாடுகள் இந்த இழப்புகளில் இருந்து தப்பின. உள்ளூர் AI தளங்கள் தரவு பரிமாற்ற செலவுகளை 30% வரை குறைக்கின்றன என்று பொருளாதார தரவுகள் சுட்டிக்காட்டுகின்றன."
      },
      {
        title: "Why It Matters",
        content: "சொந்தமாக கணினி சில்லுகள் தயாரிக்கும் திறனை அடைவது என்பது ஸ்மார்ட்போன்கள் முதல் வங்கி கட்டமைப்பு வரையிலான அனைத்து துறைகளையும் நேரடியாக பாதிக்கிறது. மேம்பட்ட GPU மற்றும் மாதிரி அமைப்புகளுக்கான அணுகல் நிறுத்தப்பட்டால் நாட்டின் பொருளாதார வளர்ச்சி உடனடியாக சரிவடையும். இது நிதித்துறை கட்டுப்பாட்டு அமைப்புகளுக்கு இடையே ஸ்திரத்தன்மை மற்றும் முதலீடுகள் குறித்த விவாதங்களை எழுப்புகிறது."
      },
      {
        title: "Future Implications",
        content: "அடுத்த பத்து ஆண்டுகளில் நாடுகள் தங்களின் சொந்த தேவைகளுக்காக தனித்தனி AI மாதிரி கட்டமைப்புகளை அமைத்துக் கொள்ளும் வாய்ப்புகள் உள்ளன. Silicon தொழிற்சாலைகள் மற்றும் சேவையகங்களை ஆதரிக்க Central Banks தங்களின் நிதி கொள்கைகளை மாற்றியமைக்க வேண்டி வரலாம். எனவே நாடுகள் தற்காலிக பொருளாதார சவால்களை எதிர்கொண்டாலும் தங்களின் தொழில்நுட்ப பாதுகாப்பிற்கே முக்கியத்துவம் அளிக்கும்."
      },
      {
        title: "Final Takeaway",
        content: "நவீன யுகத்தில் ஒரு நாடு முழுமையான சுதந்திரத்தை பெற தங்களின் சொந்த வன்பொருள் தயாரிப்புடன் உள்ளூர் மென்பொருள் மாதிரிகளையும் இணைக்க வேண்டும். உலகளாவிய பொருளாதார சூழல் குறைந்த செலவை விட அதிக பாதுகாப்பிற்கும் முக்கியத்துவத்திற்கும் மாறிக்கொண்டிருக்கிறது. இந்த மாற்றத்தை சரியாக வழிநடத்த தொழில்நுட்ப வல்லுநர்களும் கொள்கை வகுப்பாளர்களும் இணைந்து செயல்பட வேண்டும்."
      }
    ];

    keywords = keywords.map(k => {
      // Direct Tamil translations for the mock keywords to avoid mixed-language explanations
      if (k.term === "Semiconductor") {
        return {
          term: "Semiconductor",
          meaning: "மின்சாரத்தை கடத்துவதற்கும் தடுப்பதற்கும் இடைப்பட்ட கடத்துத்திறன் கொண்ட ஒரு பொருள்.",
          simpleExplanation: "கணினிகள் மற்றும் ஸ்மார்ட்போன்களுக்கு மூளையாக செயல்படும் சிலிக்கான் சில்லுகள் தயாரிக்க பயன்படும் உலோகம்.",
          example: "The semiconductor industry is investing billions in new fabrication plants."
        };
      }
      if (k.term === "AI Sovereignty") {
        return {
          term: "AI Sovereignty",
          meaning: "ஒரு நாடு தனது சொந்த செயற்கை நுண்ணறிவு உள்கட்டமைப்பு, தரவு மற்றும் அல்காரிதம்கள் மீது முழு அதிகாரம் கொண்டிருப்பது.",
          simpleExplanation: "வெளிநாட்டு நிறுவனங்களை நம்பாமல் ஒரு நாடு தன் சொந்த AI தொழில்நுட்பங்களை உள்நாட்டிலேயே உருவாக்குவது.",
          example: "Building indigenous LLMs is crucial for ensuring national AI Sovereignty."
        };
      }
      if (k.term === "Foundation Models") {
        return {
          term: "Foundation Models",
          meaning: "அதிகப்படியான தரவுகளை கொண்டு முன்கூட்டியே பயிற்சியளிக்கப்பட்ட பல வேலைகளை செய்யக்கூடிய ஒரு அடிப்படை AI மாதிரி.",
          simpleExplanation: "மொழிபெயர்ப்பு செய்தல் மற்றும் கட்டுரை எழுதுதல் போன்ற பல்வேறு தேவைகளுக்கு அடிப்படையாக பயன்படும் ஒரு பொதுவான மாதிரி.",
          example: "GPT models serve as a foundation model for many education technologies."
        };
      }
      if (k.term === "Inflation") {
        return {
          term: "Inflation",
          meaning: "பொருட்கள் மற்றும் சேவைகளின் பொதுவான விலை உயர்வு மற்றும் பணத்தின் வாங்கும் திறன் குறைவது.",
          simpleExplanation: "பொருட்களின் விலை நாளுக்கு நாள் அதிகரிப்பதால் நம்மிடம் உள்ள பணத்தின் மதிப்பு குறைந்து கொண்டே போவது.",
          example: "Central banks monitor inflation levels closely to decide when to change interest rates."
        };
      }
      if (k.term === "Repo Rate") {
        return {
          term: "Repo Rate",
          meaning: "நாட்டின் மைய வங்கி வணிக வங்கிகளுக்கு வழங்கும் கடன்களுக்கான வட்டி விகிதம்.",
          simpleExplanation: "வணிக வங்கிகள் தங்களின் பணப்பற்றாக்குறையை சமாளிக்க மைய வங்கியிடமிருந்து கடன் வாங்கும் வட்டி விகிதமாகும்.",
          example: "An increase in the repo rate usually leads to higher interest rates for home loans."
        };
      }
      if (k.term === "GDP") {
        return {
          term: "GDP",
          meaning: "ஒரு நாட்டின் எல்லைக்குள் ஒரு வருடத்தில் உற்பத்தி செய்யப்படும் அனைத்து பொருட்கள் மற்றும் சேவைகளின் மொத்த மதிப்பு.",
          simpleExplanation: "ஒரு நாட்டின் பொருளாதார வளர்ச்சி மற்றும் ஒட்டுமொத்த செயல்பாட்டை அளவிடும் ஒரு முக்கிய அளவுகோல்.",
          example: "Rising GDP indicates a growing, healthy economy with high output."
        };
      }
      return k;
    });
  }

  return { cards, keywords };
}
