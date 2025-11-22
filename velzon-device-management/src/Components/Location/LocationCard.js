

import React, { useState } from 'react';
import './LocationCard.css';

const LocationCard = () => {
  const [locationUpdateTime, setLocationUpdateTime] = useState('1 jan 1970 5:30 AM');
  const [currentLocation, setCurrentLocation] = useState('Surat, Gujarat, India');
  
  const handleFetchLocation = () => {
   
    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-US', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric' 
    });
    const formattedTime = now.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
    
    setLocationUpdateTime(`${formattedDate} ${formattedTime}`);
   
    
    setCurrentLocation('Surat, Gujarat, India'); 
  };

  return (
    <div className="card location-card">
      <h2 className="card-title">Current Location</h2>
      
      <div className="location-header">
        <span className="location-update-time">
          Location Update At: {locationUpdateTime}
        </span>
        <button 
          className="fetch-location-btn" 
          onClick={handleFetchLocation}
        >
          Fetch Current Location
        </button>
      </div>
      
      <div className="map-container">
        <div className="map-placeholder">
         
          <div className="location-pin"></div>
          <div className="map-label-surat">Surat</div>
          <div className="map-label-libra">Libra Bazaar</div>
          <div className="map-label-kadodara">Kadodara</div>
          <div className="map-label-palsana">Palsana</div>
          <div className="map-label-kamrej">Kamrej</div>
          <div className="map-label-sanctuary">Purna Wildlife Sanctuary</div>
          
          <div className="road road-56"></div>
          <div className="road road-165"></div>
          <div className="road road-48"></div>
          <div className="road road-53"></div>
        </div>
      </div>
      
   
      <p className="current-location-display">
        <strong>Address:</strong> {currentLocation}
      </p>
      
    </div>
  );
};

export default LocationCard;