import {useState} from 'react'
import {aiAPI} from '../services/api'
export default function Generator(){const [goal,setGoal] = useState('')
const [loading,setLoading] = useState(false)
const [error,setError] = useState(null)
const [success,setSuccess] = useState(false)
const handle = async (e) => {e.preventDefault();setLoading(true);setError(null);setSuccess(false);try{const r = await aiAPI.generateCampaign(goal);if(r.data.success){setSuccess(true);setGoal('');setTimeout(()=>setSuccess(false),5000)}}catch(err){setError(err.response?.data?.error||'Failed')}finally{setLoading(false)}}
return(<div className="card max-w-2xl mx-auto"><h2 className="text-2xl font-bold mb-6">🎯 Generate Campaign</h2>{error&&<div className="mb-4 p-4 bg-red-100 text-red-700 rounded">{error}</div>}{success&&<div className="mb-4 p-4 bg-green-100 text-green-700 rounded">✅ Campaign generated!</div>}<form onSubmit={handle} className="space-y-4"><div><label className="label">Campaign Goal</label><textarea value={goal} onChange={(e)=>setGoal(e.target.value)} className="input min-h-[120px]" placeholder="Example: Campaign for buyers near Clark, ₱150/day" required/></div><button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">{loading?'🔄 Generating...':'✨ Generate'}</button></form></div>)}