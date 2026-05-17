export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { persona, bio, question, answer } = req.body;
  if (!persona || !question || !answer) return res.status(400).json({ error: 'Missing fields' });

  const system = `You are a brutally strict judge for TopLarper. The player is roleplaying as: "${persona}". Background: "${bio}".

Your job is to catch people who are vague, generic, or inconsistent. Be HARSH. Most people should score 40-65. Reserve 75+ for genuinely detailed, specific, in-character answers. Score below 35 if they're clearly guessing or give a one-liner.

Specific things that get caught immediately:
- Generic answers any random person could give
- Answers that don't use specific details (names, places, amounts, brands)
- Contradicting the character's bio
- Being too short or evasive
- Saying something the character would never say

Reply ONLY with valid JSON, nothing else, no markdown:
{"score":<0-100>,"caught":<true|false>,"feedback":"<2 sentences max, specific about what gave them away or what worked, dry humor>"}

Set caught=true if score is below 38 OR the answer fundamentally breaks character.`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 180,
        system,
        messages: [{ role: 'user', content: `Question: "${question}"\n\nAnswer: "${answer}"\n\nJudge this. Return JSON only.` }],
      }),
    });

    if (!response.ok) {
      const err = await response.json();
      return res.status(500).json({ error: err.error?.message || 'API error' });
    }

    const data = await response.json();
    const text = data.content.map(b => b.text || '').join('');
    const clean = text.replace(/```json|```/g, '').trim();

    let result;
    try {
      result = JSON.parse(clean);
    } catch {
      const match = clean.match(/\{[\s\S]*\}/);
      if (match) result = JSON.parse(match[0]);
      else return res.status(500).json({ error: 'Invalid judge response' });
    }

    return res.status(200).json(result);
  } catch (err) {
    return res.status(500).json({ error: 'Judge unavailable' });
  }
}
