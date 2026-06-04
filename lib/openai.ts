import OpenAI from "openai"

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://api.deepseek.com/anthropic",
})

export const AI_MODEL = "deepseek-v4-pro"

export interface AISummaryInput {
  records: {
    type: string
    title?: string
    content?: string
    mood?: string
  }[]
  expenses: {
    amount: number
    type: "INCOME" | "EXPENSE"
    category: string
    remark?: string
  }[]
  goals: {
    title: string
    current_value: number
    target_value: number
  }[]
}

export async function generateDailySummary(input: AISummaryInput): Promise<string> {
  const response = await openai.chat.completions.create({
    model: AI_MODEL,
    messages: [
      {
        role: "system",
        content:
          "你是一个温暖的人生记录分析助手。请根据用户今日数据，生成简洁、温暖、有洞察力的每日总结。要求：中文、100字以内、结尾有一句鼓励。",
      },
      {
        role: "user",
        content: JSON.stringify(input, null, 2),
      },
    ],
    max_tokens: 200,
    temperature: 0.7,
  })

  return response.choices[0]?.message?.content ?? "今天也是美好的一天，继续保持！"
}
