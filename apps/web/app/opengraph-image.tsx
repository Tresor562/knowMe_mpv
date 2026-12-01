import { ImageResponse } from 'next/og';
export const alt = 'KnowMe — Mieux se connaître, vraiment.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{width:'100%',height:'100%',display:'flex',flexDirection:'column',justifyContent:'center',background:'#090e1c',color:'#f1f4ff',padding:80}}>
      <div style={{display:'flex',fontSize:25,color:'#a793fc',letterSpacing:5}}>KNOWME / SOCIAL EXPERIENCE</div>
      <div style={{display:'flex',fontSize:130,fontWeight:800,letterSpacing:-7,marginTop:25}}>KnowMe.</div>
      <div style={{display:'flex',fontSize:42,color:'#92a9ff',marginTop:22}}>Mieux se connaître, vraiment.</div>
      <div style={{display:'flex',fontSize:25,marginTop:75,color:'#a3aec9'}}>HONTAVYR</div>
    </div>, size
  );
}
