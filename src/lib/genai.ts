import { OpenRouter } from '@openrouter/sdk'

const oprKey = process.env.OPR
const modelFallbacks = process.env.FALLBACKS 
    ? JSON.parse(process.env.FALLBACKS)
    : ['scaledown/toolcall:free']

if (!oprKey) {
    throw new Error("OPENROUTER KEY is not set environment variables")
}

const ai = new OpenRouter({
    apiKey: oprKey,
})

export async function analyzeWithGenAI(
    text: string,
    analysisType: "summary" | "qna" | "sentiment" | "entities" | "extract",
) {
    try {
        const prompts = {
            summary: `Please provide a comprehensive summary of the following document. Include main points, key findings, and conclusions:\n\n${text}`,
            qna: `Based on the following document, generate 5 important questions and their answers:\n\n${text}`,
            sentiment: `Analyze the sentiment and tone of the following document. Provide overall sentiment (positive/negative/neutral) and key emotional tones detected:\n\n${text}`,
            entities: `Extract all named entities (people, organizations, locations, dates, etc.) from the following document:\n\n${text}`,
            extract: `Extract key information from the following document in structured format:\n\n${text}`,
        }

        const prompt = prompts[analysisType]
        const response = await ai.responses.send({
            responsesRequest: {
                models: modelFallbacks,
                input: prompt
            }
        })

        const message = response.output.find((item) => item.type === 'message')
        const output = message?.content.find((part) => part.type === 'output_text')?.text
        return output
    } catch (error) {
        console.error("GenAI error:", error)
        return `Could not analyze for ${analysisType}`
    }
}