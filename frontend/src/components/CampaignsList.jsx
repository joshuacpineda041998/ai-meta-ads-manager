import {useState,useEffect} from 'react'
import {aiAPI} from '../services/api'
export default function List(){const [campaigns,setCampaigns] = useState([])
const [loading,setLoading] = useState(true)
useEffect(()=>{(async()=>{try{const r = await aiAPI.getAllCampaigns();setCampaigns(r.data.campaigns||[])}catch(e){console.error(e)}finally{setLoading(false)}})()},[]);
if(loading) return <div className="text-center">🔄 Loading...</div>
if(!campaigns.length) return <div className="card">No campaigns yet</div>
return(<div className="space-y-4">{campaigns.map(c=>(<div key={c.id} className="card"><h3 className="text-lg font-semibold">{c.ai_response?.campaign_name}</h3><p className="text-sm text-gray-600 mt-1">{c.campaign_goal}</p><span className={`px-3 py-1 rounded text-sm mt-4 inline-block ${ c.status==='pending_approval'?'bg-yellow-100 text-yellow-800': c.status==='approved'?'bg-blue-100 text-blue-800': c.status==='published'?'bg-green-100 text-green-800':'bg-red-100 text-red-800'}`}>{c.status}</span></div>))}</div>)}