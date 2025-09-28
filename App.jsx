import React, {useState, useRef, useEffect} from 'react';
import axios from 'axios';

const PERSONAS = ['Dad','Mom','Son','Daughter','Brother','Sister','Boyfriend','Girlfriend']
const API_URL = "https://annnpuion.onrender.com"  // Replace with deployed backend URL

export default function App(){
  const [persona, setPersona] = useState(null)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const chatRef = useRef(null)

  useEffect(()=>{ if(chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight },[messages])

  async function handleSend(){
    if(!input.trim()) return
    setMessages(prev=>[...prev, {from:'you', text:input}])
    const msg = input
    setInput('')
    try{
      const res = await axios.post(API_URL, { persona, message: msg })
      setMessages(prev=>[...prev, {from:'bot', text:res.data.reply}])
    }catch{
      setMessages(prev=>[...prev, {from:'bot', text:'Server error'}])
    }
  }

  return (
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center'}}>
      <div style={{width:380, background:'#dff0ff', padding:18, borderRadius:18}}>
        <h1 style={{fontSize:32, textAlign:'center'}}>அன்புion</h1>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
          {PERSONAS.map(p=>
            <button key={p} onClick={()=>setPersona(p)} style={{padding:10, borderRadius:10, background:persona===p?'#cfeafe':'#fff'}}>{p}</button>
          )}
        </div>
        <div ref={chatRef} style={{height:250, overflowY:'auto', background:'#fff', marginTop:10, padding:10, borderRadius:10}}>
          {messages.map((m,i)=>
            <div key={i} style={{textAlign:m.from==='you'?'right':'left'}}>{m.text}</div>
          )}
        </div>
        <div style={{display:'flex', gap:8, marginTop:10}}>
          <input value={input} onChange={e=>setInput(e.target.value)} style={{flex:1}} placeholder='Type...'/>
          <button onClick={handleSend}>Send</button>
        </div>
      </div>
    </div>
  )
}