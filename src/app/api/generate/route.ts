import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY || "" });

export async function POST(req: NextRequest) {
  try {
    const { companyName, supportChannels, teamTimezones, responseTimes, departmentRouting } = await req.json();
    if (!companyName) return NextResponse.json({ error: "Company name is required." }, { status: 400 });

    const prompt = `You are an expert B2B website copywriter. Generate a comprehensive Contact Us page for:

**Company Name:** ${companyName}
**Support Channels:** ${supportChannels || "Email, Phone, Live Chat, Help Center"}
**Team Locations/Timezones:** ${teamTimezones || "Global / US-based"}
**Response Time Expectations:** ${responseTimes || "24-48 hours for email"}
**Department Routing Needs:** ${departmentRouting || "Sales, Support, Press, Partnerships"}

Generate ALL of the following:

### HERO / HEADER SECTION
Clear heading and subheadline that sets a helpful tone

### DEPARTMENT-ROUTING SECTION
For each department (Sales, Support, Press, Partnerships, General), provide:
- Contact method (email, form, phone)
- Response time expectation
- Best-fit description (who should contact this dept)

### RESPONSE TIME EXPECTATIONS
Table or list showing typical response times by channel

### CONTACT FORM COPY
Recommended form fields based on inquiry type
Placeholder text for each field
Submit button copy

### FAQ SECTION (Top 5 common questions)
Q&A pairs for common contact reasons

### OFFICE ADDRESS / LOCALIZATION
If physical locations: office descriptions with local timezone notes

### TRUST ELEMENTS
Friendly tone, reassurance copy, response commitment`;

    const completion = await client.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], temperature: 0.7 });
    const result = completion.choices[0]?.message?.content || "Failed to generate copy.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
