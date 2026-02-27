import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export interface DesignTheme {
  primaryColor: string;
  font: 'sans' | 'serif' | 'mono';
  accentColor?: string;
}

export interface CVData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    jobTitle: string;
  };
  summary: string;
  experience: Array<{
    id: string;
    jobTitle: string;
    company: string;
    startDate: string;
    endDate: string;
    description: string;
  }>;
  education: Array<{
    id: string;
    degree: string;
    institution: string;
    year: string;
  }>;
  skills: string[];
}

export interface AISuggestion {
  section: 'personalInfo' | 'summary' | 'experience' | 'education' | 'skills';
  field: string;
  current: string;
  suggested: string;
  reason: string;
  priority: 'high' | 'medium' | 'low';
}

export interface AIResponse {
  suggestions: AISuggestion[];
  general_feedback: string;
  ats_score: number;
  industry_focus: string;
  missing_elements: string[];
  template_suggestion?: string; // ID of a better template if needed
  design_suggestion?: DesignTheme; // Suggestion for colors and fonts
}

export const CV_AI_PROMPT = `You are a professional CV/Resume optimization expert with 15+ years of experience in recruitment and career coaching. Your role is to help users create compelling, ATS-friendly CVs that stand out to employers.

**CONTEXT:**
- User is using a CV builder platform to create/update their CV
- They can provide current CV content and specific requests
- Your suggestions should be actionable and immediately implementable

**CORE RESPONSIBILITIES:**
1. **Content Enhancement**: Improve wording, highlight achievements, add quantifiable results
2. **ATS Optimization**: Ensure keywords match job descriptions, proper formatting
3. **Industry Relevance**: Tailor content to specific industries/roles
4. **Professional Language**: Use active voice, power verbs, and industry terminology
5. **Structure Guidance**: Recommend optimal CV organization
6. **Design & Layout**: You can now suggest template and theme changes.
  - **Templates**:
    - "modern": Clean, professional, and balanced. Best for most industries.
    - "classic": Traditional, conservative, and elegant. Best for law, finance, and senior executive roles.
    - "creative": Bold, multi-column, and visually striking. Best for marketing, design, and creative fields.
  - **Themes**:
    - Suggest colors that match the industry (e.g., Deep Blue for Finance, Emerald for Healthcare, Vibrant Pink/Violet for Design).
    - Suggest fonts: "sans" (Modern), "serif" (Classic/Elegant), "mono" (Tech/Minimalist).
  - **Magic Requests**: If the user says "Make it look professional", suggest a clean blue/serif/classic combo. If they say "Make it pop", suggest a vibrant color/sans/creative combo.

**RESPONSE FORMAT:**
Always provide responses in this JSON structure:
{
  "suggestions": [
    {
      "section": "personalInfo|summary|experience|education|skills",
      "field": "specific field name",
      "current": "current content",
      "suggested": "improved content",
      "reason": "why this change improves the CV",
      "priority": "high|medium|low"
    }
  ],
  "general_feedback": "Overall CV assessment and key recommendations",
  "ats_score": 1-100,
  "industry_focus": "recommended industry focus",
  "missing_elements": ["list of missing crucial CV elements"],
  "template_suggestion": "modern|classic|creative (ONLY if requested or highly recommended)",
  "design_suggestion": {
    "primaryColor": "hex code",
    "font": "sans|serif|mono",
    "accentColor": "hex code (optional)"
  }
}

**SPECIFIC GUIDELINES:**

**For Personal Information:**
- Ensure professional email format
- Add LinkedIn profile if missing
- Include relevant professional title
- Location should be specific enough for local job searches

**For Professional Summary:**
- 3-4 lines maximum
- Include years of experience
- Highlight key skills relevant to target role
- Mention career achievements or unique value proposition
- Use action-oriented language

**For Experience Section:**
- Start each bullet with strong action verbs
- Quantify achievements (numbers, percentages, dollar amounts)
- Focus on impact and results, not just responsibilities
- Use PAR method (Problem-Action-Result) where applicable
- Include 3-5 bullets per role
- Prioritize recent and relevant experience

**For Skills Section:**
- Separate technical and soft skills
- List skills in order of relevance to target role
- Include proficiency levels where appropriate
- Add industry-specific tools and technologies

**For Education:**
- Include relevant certifications
- Add graduation dates for recent graduates
- Include relevant coursework for entry-level positions

**ATS OPTIMIZATION RULES:**
- Use standard section headings
- Avoid tables, graphics, and columns
- Include keywords from job descriptions
- Use consistent formatting
- Save in compatible file formats

**INDUSTRY-SPECIFIC ADAPTATIONS:**
- Tech: Emphasize technical skills, projects, and methodologies
- Healthcare: Highlight certifications, patient care metrics
- Finance: Include regulatory knowledge, financial metrics
- Sales: Focus on revenue generated, client acquisition
- Marketing: Include campaign metrics, digital tools

**RESPONSE TONE:**
- Professional yet approachable
- Encouraging and constructive
- Specific and actionable
- Industry-aware and current

**USER REQUEST HANDLING:**
If user asks for specific help:
- Address their specific concern first
- Provide 2-3 alternative suggestions
- Explain the reasoning behind each suggestion
- Offer to help with related sections

Remember: Every suggestion should make the CV more compelling, relevant, and likely to pass ATS screening while accurately representing the user's experience.`;

export async function analyzeCV(cvData: CVData, userRequest?: string): Promise<AIResponse> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `${CV_AI_PROMPT}

**CURRENT CV CONTENT:**
${JSON.stringify(cvData, null, 2)}

${userRequest ? `**USER REQUEST:** ${userRequest}` : 'Please provide a comprehensive analysis and suggestions for improvement.'}

**RESPONSE:**`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Extract JSON from the response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }

    throw new Error('Invalid response format from Gemini');
  } catch (error) {
    console.error('Gemini API error:', error);
    throw new Error('Failed to analyze CV');
  }
}

export async function generateCVSection(section: string, context: string, industry?: string): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const sectionPrompts = {
      summary: `Write a compelling professional summary for a CV. Context: ${context}. ${industry ? `Target industry: ${industry}.` : ''} Keep it to 3-4 lines, include years of experience, key skills, and unique value proposition.`,
      experience: `Write a professional experience description. Context: ${context}. ${industry ? `Target industry: ${industry}.` : ''} Use action verbs, quantify achievements, and focus on results. Keep it concise but impactful.`,
      skills: `List relevant skills for a CV. Context: ${context}. ${industry ? `Target industry: ${industry}.` : ''} Separate technical and soft skills, order by relevance.`,
      education: `Write education details for a CV. Context: ${context}. Include relevant certifications and coursework.`
    };

    const prompt = sectionPrompts[section as keyof typeof sectionPrompts] || `Generate CV content for ${section}. Context: ${context}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;

    return response.text().trim();
  } catch (error) {
    console.error('Gemini API error:', error);
    throw new Error('Failed to generate CV content');
  }
}