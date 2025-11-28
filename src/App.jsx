import React from 'react';
import UVDashboard from './components/UVDashboard';

export default function App(){
  return (
    <div className="container">
      <div className="header">
        <div>
          <h1 style={{margin:0}}>UV & Skin Safety Intelligence</h1>
          <div className="small">Personalized UV guidance — built with React and OpenWeatherMap</div>
        </div>
      </div>
      <UVDashboard />
      <div className="footer card" style={{marginTop:16}}>
        <div><strong>How to use</strong>: Enter a city name, choose your skin type, and click "Check UV". Set <code>REACT_APP_OWM_API_KEY</code> in your environment.</div>
      </div>
    </div>
  );
}
