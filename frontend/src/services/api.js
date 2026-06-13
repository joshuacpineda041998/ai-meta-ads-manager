import axios from 'axios'
const API = axios.create({baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000'})
export const aiAPI = {generateCampaign:(goal) => API.post('/api/ai/generate-campaign',{campaign_goal:goal}),getCampaign:(id) => API.get(`/api/ai/campaign/${id}`),getAllCampaigns:(status=null) => API.get('/api/ai/campaigns',{params:{status}})}
export const metaAPI = {publishCampaign:(id,url) => API.post('/api/meta/publish-campaign',{campaign_id:id,image_url:url})}
export const telegramAPI = {sendAlert:(title,msg,severity='info') => API.post('/api/telegram/send-alert',{title,message:msg,severity})}
export default API