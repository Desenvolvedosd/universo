// Vercel Serverless Function — a chave da IA fica apenas nas variáveis de ambiente.
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Método não permitido." });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(503).json({ error: "Configure GEMINI_API_KEY nas variáveis de ambiente da hospedagem." });
  const { mood, detail } = req.body || {};
  const allowed = ["Romântica e delicada","Bom dia cheio de carinho","Boa noite acolhedora","Engraçada e fofa","Uma declaração emocionante","Para quando ela estiver triste"];
  if (!allowed.includes(mood) || typeof detail !== "string" || detail.length > 240) {
    return res.status(400).json({ error: "Pedido inválido." });
  }
  const prompt = `Escreva uma mensagem em português brasileiro, natural, sensível e respeitosa para Eloysa, como um gesto de carinho de Lucas Matheus. Tom solicitado: ${mood}. Detalhe opcional: ${detail || "Nenhum"}. Não invente fatos sobre o casal, não faça promessas grandiosas, não seja possessivo, não pressione por resposta. Escreva de 70 a 120 palavras. Retorne somente a mensagem.`;
  try {
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + encodeURIComponent(key), {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.85, maxOutputTokens: 240 } })
    });
    const data = await response.json();
    if (!response.ok) return res.status(502).json({ error: "O serviço de IA não respondeu. Tente novamente." });
    const message = data.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("").trim();
    if (!message) return res.status(502).json({ error: "A IA não retornou uma mensagem." });
    return res.status(200).json({ message });
  } catch {
    return res.status(500).json({ error: "Falha temporária ao conversar com a IA." });
  }
}
