import React from 'react';
import './DeviceInfo.css';

const DeviceInfo = () => {
  return (
    <div className="card device-info">
      <h2 className="card-title">Device & User Information</h2>
            
      <div className="info-container">
        <div className="info-item">
          <span className="info-label-1">Device Id</span>
          <button type="button" className="btn btn-light">#sgsdbdsbf</button>
        </div>

        <div className="info-item">
          <span className="info-label-2">User Name</span>
          <button type="button" className="btn btn-light">Raj Ghodasra</button>
        </div>

        <div className="info-item">
          <span className="info-label-3">Phone Number</span>
          <button type="button" className="btn btn-light">+91 123 434 5654</button>
        </div>
        

        <div className="info-item">
          <span className="info-label-4">IMEI1</span>
          <button type="button" className="btn btn-light">Male</button>
        </div>

        <div className="info-item">
          <span className="info-label-5">IMEI2</span>
          <button type="button" className="btn btn-light">Male</button>
        </div>

        <div className="info-item">
          <span className="info-label-6">Phone Name</span>
          <button type="button" className="btn btn-light">#sgsdbdsbf</button>
        </div>

        <div className="info-item">
          <span className="info-label-7">Phone Series Name</span>
          <button type="button" className="btn btn-light">Raj Ghodasra</button>
        </div>

        <div className="info-item">
          <span className="info-label-8">Finance Company</span>
          <button type="button" className="btn btn-light">+91 123 434 5654</button>
        </div>

        <div className="info-item">
          <span className="info-label-9">Finance Date</span>
          <button type="button" className="btn btn-light">Male</button>
        </div>
      </div>
    </div>
  );
};

export default DeviceInfo;