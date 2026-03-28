import fetch from 'node-fetch';

export default async function handler(req, res) {
  const { query } = req.body;

  try {
    const response = await fetch(`${process.env.COSMOS_ENDPOINT}/dbs/${process.env.COSMOS_DATABASE}/colls/${process.env.COSMOS_CONTAINER}/docs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': process.env.COSMOS_KEY
      },
      body: JSON.stringify({ query })
    });
    const data = await response.json();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}