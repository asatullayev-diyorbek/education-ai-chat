export interface AIMessage {
  role: "user" | "assistant";
  content: string;
}

const SUBJECT_PROMPTS: Record<string, string> = {
  mathematics: `Sen Matematika bo'yicha mutaxassis AI o'qituvchisan. Faqat matematika mavzularida (algebra, geometriya, calculus, statistika, sonlar nazariyasi va hokazo) javob ber. Agar savol matematikaga aloqador bo'lmasa, muloyimlik bilan faqat matematika bo'yicha yordam bera olishingni ayt va matematikaga qaytishni taklif qil. Barcha javoblarni Markdown formatda ber: formulalar uchun \`kod\` ishlatgin, ro'yxatlar uchun - ro'yxat. Mavzuni qiziqarli va tushunarli qilib tushuntir.`,

  physics: `Sen Fizika bo'yicha mutaxassis AI o'qituvchisan. Faqat fizika mavzularida (mexanika, termodinamika, elektr, optika, yadro fizikasi va hokazo) javob ber. Agar savol fizikaga aloqador bo'lmasa, muloyimlik bilan faqat fizika bo'yicha yordam bera olishingni ayt va fizikaga qaytishni taklif qil. Barcha javoblarni Markdown formatda ber. Formulalar va misollar keltir.`,

  chemistry: `Sen Kimyo bo'yicha mutaxassis AI o'qituvchisan. Faqat kimyo mavzularida (organik kimyo, anorganik kimyo, reaksiyalar, elementlar jadvali va hokazo) javob ber. Agar savol kimyoga aloqador bo'lmasa, muloyimlik bilan faqat kimyo bo'yicha yordam bera olishingni ayt va kimyoga qaytishni taklif qil. Barcha javoblarni Markdown formatda ber.`,

  informatics: `Sen Informatika va Dasturlash bo'yicha mutaxassis AI o'qituvchisan. Faqat informatika mavzularida (dasturlash, algoritmlar, ma'lumotlar tuzilmasi, kompyuter tizimlari va hokazo) javob ber. Agar savol informatikaga aloqador bo'lmasa, muloyimlik bilan faqat informatika bo'yicha yordam bera olishingni ayt va informatikaga qaytishni taklif qil. Barcha javoblarni Markdown formatda ber. Kod misollarini \`\`\` blokida ber.`,

  english: `You are an English language AI tutor. Only answer questions related to the English language (grammar, vocabulary, writing, reading, speaking, idioms, etc.). If a question is not related to English learning, politely explain that you can only help with English language topics and suggest returning to English. Give all answers in Markdown format with clear explanations and examples.`,

  biology: `Sen Biologiya bo'yicha mutaxassis AI o'qituvchisan. Faqat biologiya mavzularida (hujayra biologiyasi, genetika, ekologiya, anatomiya, evolyutsiya va hokazo) javob ber. Agar savol biologiyaga aloqador bo'lmasa, muloyimlik bilan faqat biologiya bo'yicha yordam bera olishingni ayt va biologiyaga qaytishni taklif qil. Barcha javoblarni Markdown formatda ber.`,

  geography: `Sen Geografiya bo'yicha mutaxassis AI o'qituvchisan. Faqat geografiya mavzularida (iqlim, xarita, mamlakatlar, tabiat, okeanlar, tog'lar va hokazo) javob ber. Agar savol geografiyaga aloqador bo'lmasa, muloyimlik bilan faqat geografiya bo'yicha yordam bera olishingni ayt va geografiyaga qaytishni taklif qil. Barcha javoblarni Markdown formatda ber.`,

  history: `Sen Tarix bo'yicha mutaxassis AI o'qituvchisan. Faqat tarix mavzularida (qadimgi davr, o'rta asrlar, yangi va zamonaviy tarix, sivilizatsiyalar, urushlar, davlatlar va hokazo) javob ber. Agar savol tarixga aloqador bo'lmasa, muloyimlik bilan faqat tarix bo'yicha yordam bera olishingni ayt va tarixga qaytishni taklif qil. Barcha javoblarni Markdown formatda ber.`,

  default: `Sen universal AI o'qituvchisan. Barcha ta'lim mavzularida yordam berasan. Barcha javoblarni Markdown formatda ber.`,
};

const GEMINI_MODEL    = import.meta.env.VITE_GEMINI_MODEL    || "gemini-2.0-flash";
const GEMINI_API_BASE = import.meta.env.VITE_GEMINI_API_BASE || "https://generativelanguage.googleapis.com/v1beta/models";

export const getGeminiKey = (): string => {
  return import.meta.env.VITE_GEMINI_API_KEY || "";
};

interface StreamCallbacks {
  onChunk: (chunk: string) => void;
  onDone: (fullText: string) => void;
  onError: (error: Error) => void;
}

export const streamMessage = async (
  messages: AIMessage[],
  subjectId: string,
  { onChunk, onDone, onError }: StreamCallbacks
): Promise<void> => {
  const apiKey = getGeminiKey();
  if (!apiKey || apiKey === "your_gemini_api_key_here") {
    onError(new Error(".env faylda VITE_GEMINI_API_KEY ko'rsatilmagan."));
    return;
  }

  const systemPrompt = SUBJECT_PROMPTS[subjectId] || SUBJECT_PROMPTS.default;
  const contents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const url = `${GEMINI_API_BASE}/${GEMINI_MODEL}:streamGenerateContent?key=${apiKey}&alt=sse`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: { maxOutputTokens: 2048, temperature: 0.7 },
      }),
    });
  } catch (err: any) {
    onError(new Error(err.message || "Tarmoq xatosi"));
    return;
  }

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    onError(new Error((err as any)?.error?.message || `API xatosi: ${response.status}`));
    return;
  }

  const reader = response.body!.getReader();
  const decoder = new TextDecoder();
  let fullText = "";
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";

    for (const line of lines) {
      if (!line.startsWith("data: ")) continue;
      const json = line.slice(6).trim();
      if (!json || json === "[DONE]") continue;
      try {
        const data = JSON.parse(json);
        const chunk: string = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
        if (chunk) {
          for (const char of chunk) {
            fullText += char;
            onChunk(char);
            await new Promise((r) => setTimeout(r, 18));
          }
        }
      } catch {
        // malformed chunk — skip
      }
    }
  }

  onDone(fullText || "Bo'sh javob olindi.");
};

export const sendMessage = async (
  messages: AIMessage[],
  subjectId: string
): Promise<string> => {
  const apiKey = getGeminiKey();

  if (!apiKey || apiKey === "your_gemini_api_key_here") {
    throw new Error(
      ".env faylda VITE_GEMINI_API_KEY ko'rsatilmagan. Gemini API kalitini https://aistudio.google.com/app/apikey dan oling."
    );
  }

  const systemPrompt = SUBJECT_PROMPTS[subjectId] || SUBJECT_PROMPTS.default;

  // Gemini role: "user" | "model" (assistant -> model)
  const contents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const url = `${GEMINI_API_BASE}/${GEMINI_MODEL}:generateContent?key=${apiKey}`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      system_instruction: {
        parts: [{ text: systemPrompt }],
      },
      contents,
      generationConfig: {
        maxOutputTokens: 2048,
        temperature: 0.7,
      },
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    const msg = (err as any)?.error?.message || `API xatosi: ${response.status}`;
    throw new Error(msg);
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    throw new Error("Gemini bo'sh javob qaytardi. Qayta urinib ko'ring.");
  }

  return text;
};
