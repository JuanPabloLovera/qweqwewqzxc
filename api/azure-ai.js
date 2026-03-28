import fetch from 'node-fetch';

export default async function handler(req, res) {
  const { prompt } = req.body;

  try {
    const response = await fetch(`${process.env.AZURE_OPENAI_ENDPOINT}/openai/deployments/${process.env.AZURE_OPENAI_DEPLOYMENT}/completions?api-version=${process.env.AZURE_OPENAI_API_VERSION}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': process.env.AZURE_OPENAI_KEY
      },
      body: JSON.stringify({ prompt, max_tokens: 200 })
    });
    const data = await response.json();
    res.status(200).json({ result: data.choices?.[0]?.text || 'No response' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}