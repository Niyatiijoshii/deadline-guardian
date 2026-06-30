import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

export async function analyzeTask(task) {
  const today = new Date();
  const deadline = new Date(task.deadline);

  const daysRemaining = Math.ceil(
    (deadline - today) / (1000 * 60 * 60 * 24)
  );

  const prompt = `
You are Deadline Guardian AI.

Today's Date: ${today.toDateString()}

Task Details

Category: ${task.category}
Task Type: ${task.taskType}
Task Name: ${task.taskName}
Difficulty: ${task.difficulty}
Deadline: ${task.deadline}

Days Remaining: ${daysRemaining}

Analyze the task.

IMPORTANT RULES

- Keep every answer SHORT.
- Do NOT explain your thinking.
- Do NOT write paragraphs.
- Do NOT use markdown.
- Do NOT use **bold**.
- Do NOT use headings inside the response.
- Return ONLY valid JSON.

Priority Rules

- Due today = Critical
- 1 day left = Critical
- 2-3 days = High
- 4-7 days = Medium
- More than 7 days = Low

Return EXACTLY this JSON format.

{
  "estimatedTime":"2 hours",
  "priority":"Critical",
  "risk":"Very High",
  "rescuePlan":[
    "Read requirements",
    "Start immediately",
    "Review work",
    "Submit before deadline"
  ],
  "productivityTips":[
    "Turn off notifications."
  ]
}

Rules for each field:

estimatedTime
- Maximum 3 words.

priority
- Only one of:
Critical
High
Medium
Low

risk
- Only one of:
Very High
High
Medium
Low

rescuePlan
- Exactly 4 steps.
- Maximum 5 words each.
- Use action verbs.

productivityTips
- Exactly 1 sentence.
- Maximum 6 words.
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  let text = response.text;

  text = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(text);
}