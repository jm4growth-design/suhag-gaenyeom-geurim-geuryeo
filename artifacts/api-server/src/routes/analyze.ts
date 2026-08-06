import { Router, type IRouter } from "express";
import OpenAI from "openai";

const router: IRouter = Router();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

interface AnalyzeRequest {
  imageBase64: string; // base64-encoded PNG (no data URL prefix needed, but accept both)
  word: string;
  description: string;
}

interface AnalyzeResponse {
  verdict: "good" | "hint" | "unclear";
  message: string;
}

router.post("/analyze", async (req, res) => {
  try {
    const { imageBase64, word, description } = req.body as AnalyzeRequest;

    if (!imageBase64 || !word) {
      res.status(400).json({ error: "imageBase64 and word are required" });
      return;
    }

    // Accept both raw base64 and data URL
    const base64Data = imageBase64.startsWith("data:")
      ? imageBase64
      : `data:image/png;base64,${imageBase64}`;

    const prompt = `너는 초등학교 수학 학습 도우미야. 학생이 수학 개념어를 그림으로 표현했어.

개념어: "${word}"
개념 설명: "${description}"

위 그림이 이 수학 개념을 얼마나 잘 표현하고 있는지 판단해줘.

반드시 다음 JSON 형식으로만 답해:
{
  "verdict": "good" | "hint" | "unclear",
  "message": "한국어 피드백 메시지 (1~2문장)"
}

판정 기준:
- "good": 개념의 핵심 요소가 그림에 명확히 보임. 칭찬과 구체적인 칭찬 이유를 담은 따뜻한 메시지.
- "hint": 그림은 있지만 개념이 완전히 표현되지 않음. 틀렸다고 하지 말고 개념의 어떤 부분을 추가하면 좋을지 부드럽게 안내.
- "unclear": 그림이 비어 있거나 너무 추상적이어서 판단이 어려움. "다시 한 번 그려볼까요?"처럼 격려하는 메시지.

메시지는 항상 아이에게 말하는 것처럼 따뜻하고 긍정적으로 써줘. 절대 "틀렸어요"라고 하지 마.
JSON만 출력하고 다른 텍스트는 쓰지 마.`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      max_tokens: 300,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image_url",
              image_url: {
                url: base64Data,
                detail: "low",
              },
            },
            {
              type: "text",
              text: prompt,
            },
          ],
        },
      ],
    });

    const raw = response.choices[0]?.message?.content?.trim() ?? "";

    // Parse JSON from the response
    let parsed: AnalyzeResponse;
    try {
      // Strip markdown code fences if present
      const cleaned = raw.replace(/^```json\s*/i, "").replace(/\s*```$/, "").trim();
      parsed = JSON.parse(cleaned) as AnalyzeResponse;
      if (!["good", "hint", "unclear"].includes(parsed.verdict)) {
        throw new Error("invalid verdict");
      }
    } catch {
      // Fallback if JSON parsing fails
      parsed = {
        verdict: "unclear",
        message: "그림을 잘 봤어요! 조금 더 자세하게 그려볼까요? 😊",
      };
    }

    res.json(parsed);
  } catch (err) {
    // Log error server-side but return a friendly fallback
    console.error("analyze error:", err);
    res.status(500).json({
      verdict: "unclear",
      message: "잠시 후 다시 시도해줘요! 선생님이 기다리고 있어요 😊",
    });
  }
});

export default router;
