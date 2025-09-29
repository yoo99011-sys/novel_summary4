export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try{
    const { text } = req.body || {};
    if(!text || !text.trim()) return res.status(400).json({ error: 'No text provided' });

    const apiKey = process.env.GEMINI_API_KEY;
    if(!apiKey) return res.status(500).json({ error: 'Missing GEMINI_API_KEY' });

    const endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';
    const body = {
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: `당신은 소설 요약 도우미입니다. 아래 소설을 읽고 다음 3가지 항목만 마크다운 표로 정리해 주세요:\n\n1) 주요 회차 내용(요약): 전체 줄거리를 한 문단으로 간결하게 정리\n2) 장소: 주요 사건이 발생한 장소만 나열\n3) 설정 및 메모: 인물 성격, 관계, 습관 등 기억해야 할 정보\n\n소설:\n${text}`
            }
          ]
        }
      ]
    };

    // Choose header vs key query param depending on key format
    let url = endpoint;
    let headers = { 'Content-Type': 'application/json' };
    let resp;
    if(apiKey.startsWith('AIza')){
      // API key style
      url = endpoint + '?key=' + apiKey;
      resp = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) });
    }else{
      headers['Authorization'] = 'Bearer ' + apiKey;
      resp = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) });
    }

    const data = await resp.json();

    // Parse robustly
    let summary = '';
    if(data?.candidates?.[0]?.content?.parts?.[0]?.text) summary = data.candidates[0].content.parts[0].text;
    else if(data?.output_text) summary = data.output_text;
    else if(typeof data === 'string') summary = data;
    else {
      return res.status(500).json({ error: 'Gemini returned empty response', raw: data });
    }

    return res.status(200).json({ summary, raw: data });
  }catch(e){
    console.error('summarize error', e);
    return res.status(500).json({ error: e.message || 'Internal error' });
  }
}
