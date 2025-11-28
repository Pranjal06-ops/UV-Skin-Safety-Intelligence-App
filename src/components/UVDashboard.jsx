import React, { useState } from 'react';
import { estimateTimeToBurn, recommendSPF, uvCategory } from '../utils/uvUtils';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function UVDashboard(){
  const [city, setCity] = useState('');
  const [uv, setUV] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [skinType, setSkinType] = useState(3);
  const [loading, setLoading] = useState(false);
  const [note, setNote] = useState('');

  async function fetchByCity(){
    if(!city) return;
    setLoading(true);
    setNote('');
    try{
      const apiKey = process.env.REACT_APP_OWM_API_KEY;
      if(!apiKey){
        setNote('ERROR: Please set REACT_APP_OWM_API_KEY in your environment.');
        setLoading(false);
        return;
      }
      // Geocoding to get lat/lon
      const geoRes = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${apiKey}`);
      const geo = await geoRes.json();
      if(!geo || geo.length === 0){
        setNote('Location not found.');
        setLoading(false);
        return;
      }
      const { lat, lon } = geo[0];
      // One Call API for UV index and hourly forecast (use current and hourly)
      const onecall = await fetch(`https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&exclude=minutely,alerts&units=metric&appid=${apiKey}`);
      const data = await onecall.json();
      // Current UV index may be in data.current.uvi
      const currentUV = data.current && data.current.uvi ? data.current.uvi : null;
      setUV(currentUV);
      // Prepare next 24-hour UV forecast from hourly data if available
      const hourly = (data.hourly || []).slice(0,24).map(h => ({dt:h.dt, uvi:h.uvi}));
      setForecast(hourly);
    }catch(err){
      console.error(err);
      setNote('Error fetching data. Check console for details.');
    }finally{
      setLoading(false);
    }
  }

  const unprotectedMinutes = uv ? estimateTimeToBurn(uv, skinType) : null;
  const spf = uv ? recommendSPF(uv, skinType) : null;
  const category = uv ? uvCategory(uv) : '';

  const chartData = {
    labels: forecast.map(f => {
      const d = new Date(f.dt * 1000);
      return d.getHours() + ':00';
    }),
    datasets: [{
      label: 'UV Index (next 24h)',
      data: forecast.map(f => f.uvi),
      fill: true,
      tension:0.3,
    }]
  };

  return (
    <div className="card">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}>
        <div>
          <h2 style={{margin:0}}>UV & Skin Safety Intelligence</h2>
          <div className="small">Personalized UV guidance & SPF recommendations</div>
        </div>
      </div>

      <div className="controls">
        <input className="input" placeholder="Enter city (e.g., Boston, MA)" value={city} onChange={e=>setCity(e.target.value)} />
        <select className="select" value={skinType} onChange={e=>setSkinType(Number(e.target.value))}>
          <option value={1}>Skin type I (very fair)</option>
          <option value={2}>Skin type II (fair)</option>
          <option value={3}>Skin type III (medium)</option>
          <option value={4}>Skin type IV (olive)</option>
          <option value={5}>Skin type V (brown)</option>
          <option value={6}>Skin type VI (dark)</option>
        </select>
        <button className="btn" onClick={fetchByCity} disabled={loading}>{loading? 'Loading...':'Check UV'}</button>
      </div>

      {note && <div style={{color:'salmon',marginTop:8}}>{note}</div>}

      <div className="grid" style={{marginTop:12}}>
        <div>
          <div className="card" style={{padding:16}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <div>
                <div className="small">Current UV Index</div>
                <div className="uv-score">{uv !== null ? uv : '--'}</div>
                <div className="small">Category: <strong>{category}</strong></div>
              </div>
              <div style={{textAlign:'right'}}>
                <div className="small">Estimated time to burn (no protection)</div>
                <div style={{fontSize:20,fontWeight:700}}>{unprotectedMinutes? Math.round(unprotectedMinutes) + ' min' : '--'}</div>
                <div className="small">Recommended SPF: <strong>{spf? 'SPF ' + spf : '--'}</strong></div>
              </div>
            </div>
            <div className="recommendation">
              <div style={{fontWeight:700}}>Protection Tips</div>
              <ul style={{margin:'6px 0 0 18px'}}>
                <li>Use broad-spectrum sunscreen and reapply every 2 hours, or after swimming/sweating.</li>
                <li>Wear a wide-brim hat, sunglasses, and UV-protective clothing when UV is {category}.</li>
                <li>Seek shade between 10 AM and 4 PM when UV tends to be highest.</li>
              </ul>
            </div>
          </div>

          <div style={{marginTop:12}} className="card">
            <h3 style={{marginTop:0}}>24-hour UV Forecast</h3>
            {forecast.length>0 ? <Line data={chartData} /> : <div className="small">No forecast yet. Enter a city and click "Check UV".</div>}
          </div>
        </div>

        <div className="card" style={{padding:12}}>
          <h4 style={{marginTop:0}}>Quick Reference</h4>
          <div className="small">UV Category Guide</div>
          <ol>
            <li><strong>Low (0-2):</strong> Minimal protection needed.</li>
            <li><strong>Moderate (3-5):</strong> Cover up, use sunscreen on sensitive skin.</li>
            <li><strong>High (6-7):</strong> Protection required; reduce sun exposure.</li>
            <li><strong>Very High (8-10):</strong> Extra protection; avoid mid-day sun.</li>
            <li><strong>Extreme (11+):</strong> Take all precautions; unprotected skin can burn quickly.</li>
          </ol>
          <div style={{marginTop:10}}>
            <div className="small">Notes</div>
            <p className="small">This app provides estimates. For medical advice, consult a dermatologist or public health guidance.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
