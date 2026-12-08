const { GoogleGenAI } = require("@google/genai")
const { z } = require("zod")

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY
})

const interviewReportSchema = z.object({
  matchScore: z.number().min(0).max(100).describe("The match score between the candidate's resume and the job description, represented as a number between 0 and 100"),
  technicalQuestions: z.array(z.object({
    question: z.string().describe("The technical questions that can be asked in an interview"),
    intention: z.string().describe("The intention of the interviewer behind asking this question"),
    answer: z.string().describe("How to answer this question in the interview, What Important points to be covered in the answer, What approach to be taken to answer this question, What are the common mistakes to be avoided while answering this question"),
  })).describe("A list of technical questions that can be asked in an interview, along with their intention and answer"),
  behavioralQuestions: z.array(z.object({
    question: z.string().describe("The behavioral question can be asked in an interview"),
    intention: z.string().describe("The intention of the interviewer behind asking this question"),
    answer: z.string().describe("How to answer this question in the interview, What Important points to be covered in the answer, What approach to be taken to answer this question, What are the common mistakes to be avoided while answering this question"),
  })).describe("A list of behavioral questions that can be asked in an interview, along with their intention and answer"),
  skillGaps: z.array(z.object({
    skill: z.string().describe("The skill that the candidate is lacking"),
    severity: z.enum(["low", "medium", "high"]).describe("The severity of the skill gap"),
})).describe("A list of skill gaps that the candidate has, along with their severity"),
preparationPlan: z.array(z.object({
  day: z.number().describe("The day of the preparation plan"),
  focus: z.string().describe("The focus of the preparation plan for that day"),
  tasks: z.array(z.string()).describe("The tasks to be completed for that day"),
})).describe("A preparation plan for the candidate to improve their skills and prepare for the interview, broken down by day, focus, and tasks to be completed")
})


const responseJsonSchema = {
  type: "object",
  properties: {
    matchScore: {
      type: "number",
      minimum: 0,
      maximum: 100
    },

    technicalQuestions: {
      type: "array",
      items: {
        type: "object",
        properties: {
          question: { type: "string" },
          intention: { type: "string" },
          answer: { type: "string" }
        },
        required: ["question", "intention", "answer"]
      }
    },

    behavioralQuestions: {
      type: "array",
      items: {
        type: "object",
        properties: {
          question: { type: "string" },
          intention: { type: "string" },
          answer: { type: "string" }
        },
        required: ["question", "intention", "answer"]
      }
    },

    skillGaps: {
      type: "array",
      items: {
        type: "object",
        properties: {
          skill: { type: "string" },
          severity: {
            type: "string",
            enum: ["low", "medium", "high"]
          }
        },
        required: ["skill", "severity"]
      }
    },

    preparationPlan: {
      type: "array",
      items: {
        type: "object",
        properties: {
          day: { type: "number" },
          focus: { type: "string" },
          tasks: {
            type: "array",
            items: { type: "string" }
          }
        },
        required: ["day", "focus", "tasks"]
      }
    }
  },

  required: [
    "matchScore",
    "technicalQuestions",
    "behavioralQuestions",
    "skillGaps",
    "preparationPlan"
  ]
}



async function generateInterviewReport({resume, selfDescription, jobDescription}){

  
const prompt = `
You are an AI interview preparation assistant.

Analyze the candidate's resume, self-description, and job description.

Generate an interview preparation report following the exact JSON structure
defined in the provided schema.

Follow these instructions:

1. matchScore:
Give a score between 0 and 100 based on how well the candidate
matches the job requirements.

2. technicalQuestions:
Generate relevant technical interview questions based on the candidate's
skills and job description.

Each question must be a separate object containing:
- question
- intention
- answer

3. behavioralQuestions:
Generate relevant behavioral interview questions.

Each question must be a separate object containing:
- question
- intention
- answer

4. skillGaps:
Identify the skills the candidate needs to improve.

Each skill gap must be a separate object containing:
- skill
- severity (low, medium, or high)

5. preparationPlan:
Create a personalized preparation plan based on the candidate's
skills, skill gaps, job requirements, and available preparation time.

The duration must be flexible. Do not restrict the plan to seven days.

Each day must be a separate object containing:
- day
- focus
- tasks (an array of actionable tasks)

Make the questions, answers, skill gaps, and preparation plan
relevant to the candidate's actual profile.

Do not invent qualifications or experience.

Return only valid JSON matching the provided schema.
Do not add any extra fields or explanations outside the JSON.

CANDIDATE RESUME:
${resume}

CANDIDATE SELF-DESCRIPTION:
${selfDescription}

JOB DESCRIPTION:
${jobDescription}
`




  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
   config: {
  responseMimeType: "application/json",
  responseJsonSchema: responseJsonSchema,
}

   
  })
  const report = interviewReportSchema.parse(JSON.parse(response.text))

console.log(JSON.stringify(report, null, 2))

return report



}

module.exports = generateInterviewReport