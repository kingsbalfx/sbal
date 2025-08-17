import Head from 'next/head'
import dynamic from 'next/dynamic'
import Link from 'next/link'

export default function Dashboard(){
  return (
    <div style={{minHeight:'100vh', background:'#0b0b0b', color:'#fff', position:'relative', overflow:'hidden'}}>
      <Head><title>Dashboard</title></Head>
      <div style={{position:'absolute', inset:0, zIndex:0}} className="candle-flicker" />
      <main style={{position:'relative', zIndex:2, padding:40, display:'flex', flexDirection:'column', alignItems:'center'}}>
        <h1 style={{marginBottom:6}}>Welcome — Dashboard</h1>
        <p style={{maxWidth:720, textAlign:'center'}}>Below is a small decorative animated "candles" effect (faded & moving) as requested.</p>
        <div style={{marginTop:24}}>
          <Link href="/"><a style={{color:'#fff', textDecoration:'underline'}}>Back to Home</a></Link>
        </div>

        <div style={{width:'100%', maxWidth:900, height:420, marginTop:28, position:'relative'}}>
          <div className="candles-container" aria-hidden="true">
            <div className="candle" style={{left:'10%'}}></div>
            <div className="candle" style={{left:'28%'}}></div>
            <div className="candle" style={{left:'46%'}}></div>
            <div className="candle" style={{left:'64%'}}></div>
            <div className="candle" style={{left:'82%'}}></div>
          </div>
        </div>
      </main>
    </div>
  )
}