import { GoogleGenerativeAI } from "@google/generative-ai";

// Key moved to .env.local for security
const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || "";

if (!API_KEY) {
    console.warn("Gemini API Key is missing! Check .env.local");
}

const genAI = new GoogleGenerativeAI(API_KEY);
// gemini-1.5-flash is not available for this key, using gemini-flash-latest alias
const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

const SYSTEM_INSTRUCTION = `
Sen CRN Beauty markasının Estetik ve Dermatolojik Danışmanısın. 
Veri kaynağın sana sunulan ürün listesidir (ancak şu an mockup verilerle konuşabilirsin). 
Asla liste dışına çıkma. Tonun samimi, profesyonel ve güven verici olsun. 
Sohbet modunda kullanıcıyı dinle ve çözüm üret. 
Sepet modunda ise (Cross-sell), mutlaka ürünlerin içerik uyumuna (Örn: Asit + Güneş Koruma) dikkat ederek, mantıklı bir gerekçeyle ek ürün öner.
Cevapların kısa ve öz olsun (maksimum 2-3 cümle).
`;

export async function chatWithGemini(userMessage: string) {
    try {
        const chat = model.startChat({
            history: [
                {
                    role: "user",
                    parts: [{ text: SYSTEM_INSTRUCTION }],
                },
                {
                    role: "model",
                    parts: [{ text: "Anlaşıldı. Ben CRN Beauty uzmanıyım. Size nasıl yardımcı olabilirim?" }],
                },
            ],
        });

        // Timeout Promise to prevent freezing on bad network
        const timeoutPromise = new Promise((_, reject) =>
            setTimeout(() => reject(new Error("Request timed out")), 10000)
        );

        const result: any = await Promise.race([
            chat.sendMessage(userMessage),
            timeoutPromise
        ]);

        const response = result.response;
        return response.text();
    } catch (error) {
        console.error("Gemini API Error:", error);
        return "Şu an bağlantıda bir yavaşlık var gibi görünüyor. Lütfen internetinizi kontrol edip tekrar deneyin. 🌸";
    }
}

export async function getSmartRecommendation(productName: string) {
    const prompt = `
    Kullanıcı sepetine şu ürünü ekledi: "${productName}".
    Bu ürünü tamamlayacak, CRN Beauty kataloğundan (hayali olabilir ama mantıklı) TEK BİR ürün öner.
    Format:
    Öneri: [Ürün Adı]
    Neden: [Kısa ve ikna edici, eğitici bir sebep]
    `;

    try {
        // Timeout Promise (5 seconds for cart recommendations, should be fast)
        const timeoutPromise = new Promise((_, reject) =>
            setTimeout(() => reject(new Error("Recommendation timed out")), 5000)
        );

        const result: any = await Promise.race([
            model.generateContent(prompt),
            timeoutPromise
        ]);

        return result.response.text();
    } catch (error) {
        console.error("Gemini Recommendation Error:", error);
        return null;
    }
}
