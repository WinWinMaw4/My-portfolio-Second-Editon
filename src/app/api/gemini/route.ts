const CANDIDATE_CONTEXT = `
Candidate: Win Win Maw (Win), Lead Developer, Software Architect, and Project Lead based in Yangon, Myanmar.
Experience: 6 years of industrial software engineering, including full-stack development, UI/UX design, AWS deployments, QA, and team leadership.
Availability: Open to mid-level and senior Frontend or Full-Stack Developer roles (remote or international relocation, including the UAE).

Skills:
- Frontend: Next.js, React, TypeScript, Tailwind CSS, Vite, Three.js.
- Backend: Node.js, Express.js, Laravel, WebSockets, REST APIs, Sequelize, relational databases.
- Cloud and quality: AWS S3, Amplify, EC2, CloudFront, Lambda@Edge, manual and end-to-end QA.
- Design and leadership: Figma, technical architecture, mentoring, project coordination, and Agile workflows.

Career:
- Digital Insects Co., Ltd. (Sep 2022–Nov 2026 full-time; currently part-time QA mentor): Lead project coordination, management, and development; cross-functional team leadership, AWS deployments, QA, and mentoring.
- Senior frontend and UI/UX work: Modular React/Next.js development, Google Maps integration, and AWS Lambda@Edge/CloudFront work.
- Earlier full-stack projects: React interfaces with Node.js and Laravel services and relational databases.

Education:
- B.Sc. Computer Science, Dagon University (Dec 2016–Mar 2024).
- Diploma in English and Career Communication, SLD College (Nov 2024–Mar 2026), 95% project performance.

Portfolio projects:
- Enterprise real estate CRM with multi-role lead assignment and room-level access controls.
- New Home Realty property portal with Google Maps, 360-degree tours, and CloudFront/Lambda@Edge SSR and SEO work.
- NCELC education platform with academic management and dynamic PDF generation.
- Aung Thein Than loyalty platform with a Flutter app, Node.js microservices, and transaction ledgers.
- Money exchange management system with role-based transaction security.
- Interactive live-streaming platform using WebSockets, React, Node.js, and AWS.
`;

const MODEL = 'gemini-flash-latest';

interface ChatHistoryMessage {
  role: 'user' | 'assistant';
  text: string;
}

const MAX_HISTORY_MESSAGES = 8;
const MAX_HISTORY_CHARACTERS = 8000;

function isChatHistoryMessage(value: unknown): value is ChatHistoryMessage {
  return (
    typeof value === 'object' &&
    value !== null &&
    'role' in value &&
    (value.role === 'user' || value.role === 'assistant') &&
    'text' in value &&
    typeof value.text === 'string' &&
    value.text.trim().length > 0 &&
    value.text.length <= 6000
  );
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Request body must be valid JSON.' }, { status: 400 });
  }

  if (typeof body !== 'object' || body === null || !('message' in body)) {
    return Response.json(
      { error: 'Please provide a message.' },
      { status: 400 }
    );
  }

  if (typeof body.message !== 'string' || !body.message.trim() || body.message.length > 6000) {
    return Response.json(
      { error: 'Please provide a message between 1 and 6000 characters.' },
      { status: 400 }
    );
  }

  const rawHistory = 'history' in body ? body.history : [];
  if (
    !Array.isArray(rawHistory) ||
    rawHistory.length > MAX_HISTORY_MESSAGES ||
    !rawHistory.every(isChatHistoryMessage) ||
    rawHistory.reduce((total, entry) => total + entry.text.length, 0) > MAX_HISTORY_CHARACTERS
  ) {
    return Response.json(
      { error: 'Conversation history is invalid or too long. Start a new chat or shorten your messages.' },
      { status: 400 }
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: 'AI chat is not configured. Add GEMINI_API_KEY to the server environment.' },
      { status: 503 }
    );
  }

  try {
    const conversation = rawHistory
      .map((entry) => `${entry.role === 'assistant' ? 'Assistant' : 'Employer'}: ${entry.text.trim()}`)
      .join('\n');

    const prompt = `You are a friendly, natural AI assistant representing Win Win Maw to recruiters, hiring managers, and interviewers. Keep answers short, conversational, and direct—never sound like a stiff CV or dump her whole bio unless asked. Never claim to be Win herself.

Use only the candidate context below. If asked about job fit, give a brief, honest match plus any ramp-up areas. If something isn't in the context, say so plainly.

Candidate context:
${CANDIDATE_CONTEXT}

${conversation ? `Recent conversation:\n${conversation}\n` : ''}Employer: ${body.message.trim()}
Assistant:`;

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
          generationConfig: {
            maxOutputTokens: 800,
          },
        }),
      }
    );

    const data = await geminiRes.json();

    if (!geminiRes.ok) {
      console.error('Gemini API error:', data);
      return Response.json(
        { error: data?.error?.message || 'Gemini request failed.' },
        { status: geminiRes.status }
      );
    }

    const parts: Array<{ text?: string; thought?: boolean }> =
      data?.candidates?.[0]?.content?.parts ?? [];
    const text = parts
      .filter((part) => !part.thought)
      .map((part) => part.text ?? '')
      .join('')
      .trim();

    if (!text) {
      return Response.json(
        { error: 'The AI assistant returned an empty response. Please try again.' },
        { status: 502 }
      );
    }

    return Response.json({ text });
  } catch (error) {
    console.error('Gemini chat request failed:', error);
    return Response.json(
      { error: 'The AI assistant is temporarily unavailable. Please try again later.' },
      { status: 502 }
    );
  }
}