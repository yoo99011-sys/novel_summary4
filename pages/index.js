import { useState } from 'react';

export default function Home(){
  const [text, setText] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [raw, setRaw] = useState(null);

  const handleSummarize = async ()=>{
    if(!text.trim()){ setSummary('❗ 소설 본문을 입력해주세요.'); return; }
    setLoading(true); setSummary(''); setRaw(null);
    try{
      const res = await fetch('/api/summarize', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ text })
      });
      const data = await res.json();
      if(data.error){
        setSummary('❌ 에러: ' + data.error);
        setRaw(data.raw || null);
      }else{
        setSummary(data.summary || '요약을 받지 못했습니다.');
        setRaw(data.raw || null);
      }
    }catch(e){
      setSummary('❌ 네트워크 오류: ' + e.message);
    }finally{
      setLoading(false);
    }
  };

  return (
    <div className='container'>
      <div className='card'>
        <h1 style={{margin:'0 0 8px 0'}}>📚 소설 요약기 (Gemini - 1.5 Flash)</h1>
        <div className='muted' style={{marginBottom:12}}>원문을 왼쪽에 붙여넣고 '요약하기'를 누르세요. Vercel 배포 시 환경변수 <code>GEMINI_API_KEY</code> 필요.</div>
        <textarea className='input' placeholder='여기에 소설 본문을 붙여넣으세요...' value={text} onChange={e=>setText(e.target.value)}></textarea>
        <div style={{display:'flex',gap:12,marginTop:12,alignItems:'center'}}>
          <button className='btn' onClick={handleSummarize} disabled={loading}>{loading ? '요약 중...' : '요약하기'}</button>
          <div className='muted'>요약은 Gemini 1.5 Flash 모델을 사용합니다.</div>
        </div>

        <div className='panels'>
          <div>
            <h3 style={{margin:'12px 0 6px 0'}}>📝 원문 (입력)</h3>
            <div className='panel'><pre>{text || '원문이 여기에 표시됩니다.'}</pre></div>
          </div>
          <div>
            <h3 style={{margin:'12px 0 6px 0'}}>📜 요약 결과</h3>
            <div className='panel'><pre>{summary || '요약 결과가 여기에 표시됩니다.'}</pre></div>
          </div>
        </div>

        <div style={{marginTop:12}} className='muted'>
          {raw ? <details><summary>원시 응답(raw) 보기</summary><pre style={{marginTop:8}}>{JSON.stringify(raw,null,2)}</pre></details> : null}
        </div>
      </div>
    </div>
  );
}
