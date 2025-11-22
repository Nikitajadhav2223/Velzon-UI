import React, { useState } from 'react';
import './QuickAction.css';


import { FaLock, FaLockOpen, FaMobileAlt, FaUnlock, FaImage, FaBan, FaCamera } from 'react-icons/fa';
import { PiCameraSlashFill } from "react-icons/pi";

const QuickActions = ({ onLockUnlock }) => {

  const [locationToggle, setLocationToggle] = useState(false);
  const [keyFeature, setKeyFeature] = useState(false);
  const [mediaTransfer, setMediaTransfer] = useState(false);
  const [networkConnection, setNetworkConnection] = useState(false);

 
  const handleLocationToggle = () => setLocationToggle(!locationToggle);
  const handleKeyFeatureToggle = () => setKeyFeature(!keyFeature);
  const handleMediaTransferToggle = () => setMediaTransfer(!mediaTransfer);
  const handleNetworkConnectionToggle = () => setNetworkConnection(!networkConnection);

  return (
    <div className="card quick-actions">
      <h2 className="card-title">Quick Action</h2>
      <div className="actions-grid">
      
        <button className="action-btn" onClick={onLockUnlock}>
          <div className="action-icon">
          <FaLock/>
          </div>
          <div>
            <div className='device'>Device</div>
            <div className='locktext'>Lock Device</div>
          </div>
          <div>
            <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" fill="currentColor" className="bi bi-arrow-right" viewBox="0 0 16 16">
              <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"/>
            </svg>
          </div>
        </button>

        <button className="action-btn">
          <div className="action-icon">
         <FaLockOpen/> 
          </div>
          <div>
            <div className='device'>Device</div>
            <div className='locktext'>Unlock Device</div>
          </div>
          <div>
            <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" fill="currentColor" className="bi bi-arrow-right" viewBox="0 0 16 16">
              <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"/>
            </svg>
          </div>
        </button>

        <button className="action-btn">
          <div className="action-icon">
         <FaMobileAlt/>
          </div>
          <div>
            <div className='device'>App</div>
            <div className='locktext'>Lock App</div>
          </div>
          <div>
            <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" fill="currentColor" className="bi bi-arrow-right" viewBox="0 0 16 16">
              <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"/>
            </svg>
          </div>
        </button>

        <button className="action-btn">
          <div className="action-icon">
         < FaUnlock/>
          </div>
          <div>
            <div className='device'>App</div>
            <div className='locktext'>Unlock App</div>
          </div>
          <div>
            <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" fill="currentColor" className="bi bi-arrow-right" viewBox="0 0 16 16">
              <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"/>
            </svg>
          </div>
        </button>

        <button className="action-btn">
          <div className="action-icon">
          < FaImage/>
          </div>
          <div>
            <div className='device'>Wallpaper</div>
            <div className='locktext'>Enable Wallpaper</div>
          </div>
          <div>
            <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" fill="currentColor" className="bi bi-arrow-right" viewBox="0 0 16 16">
              <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"/>
            </svg>
          </div>
        </button>

        <button className="action-btn">
          <div className="action-icon">
           < FaBan/>
          </div>
          <div>
            <div className='device'>Wallpaper</div>
            <div className='locktext'>Disable Wallpaper</div>
          </div>
          <div>
            <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" fill="currentColor" className="bi bi-arrow-right" viewBox="0 0 16 16">
              <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"/>
            </svg>
          </div>
        </button>

        <button className="action-btn">
          <div className="action-icon">
          <FaCamera/>
          </div>
          <div>
            <div className='device'>Camera</div>
            <div className='locktext'>Enable Camera</div>
          </div>
          <div>
            <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" fill="currentColor" className="bi bi-arrow-right" viewBox="0 0 16 16">
              <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"/>
            </svg>
          </div>
        </button>

        <button className="action-btn">
          <div className="action-icon">
       <PiCameraSlashFill/>
          </div>
          <div>
            <div className='device'>Camera</div>
            <div className='locktext'>Disable Camera</div>
          </div>
          <div>
            <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" fill="currentColor" className="bi bi-arrow-right" viewBox="0 0 16 16">
              <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"/>
            </svg>
          </div>
        </button>
      </div>

      <br />

      <h2 className="card-title">Quick Action</h2>
      <div className="actions-grid">
        <button className="action-btn">
          <div className='text'>Send Audio Reminder</div>
        </button>

        <button className="action-btn">
          <div className='text'>Send Screen Reminder</div>
        </button>

        <button className="action-btn">
          <div className='text'>View Offline/unlock code</div>
        </button>

        <button className="action-btn">
          <div className='text'>Get phone number of customer</div>
        </button>

        <button className="action-btn">
          <div className='text'>Reboot</div>
        </button>

        <button className="action-btn">
          <div className='text'>Hide/Unhide our own app</div>
        </button>

        <button className="action-btn">
          <div className='text'>Hide/Unhide our own app</div>
        </button>

        <button className="action-btn">
          <div className='text'>Hide/Unhide our own app</div>
        </button>


        <button className="action-btn" onClick={handleLocationToggle}>
          <div className='text1'>Location Toggle</div>
          <img className='img' src={locationToggle ? 'https://cdn-icons-png.flaticon.com/512/5720/5720465.png' : 'https://cdn-icons-png.flaticon.com/512/5720/5720464.png'} alt='toggle'/>
        </button>

        <button className="action-btn" onClick={handleKeyFeatureToggle}>
          <div className='text1'>Key Feature</div>
          <img className='img1' src={keyFeature ? 'https://cdn-icons-png.flaticon.com/512/5720/5720465.png' : 'https://cdn-icons-png.flaticon.com/512/5720/5720464.png'} alt='toggle'/>
        </button>

        <button className="action-btn" onClick={handleMediaTransferToggle}>
          <div className='text1'>Media Transfer</div>
          <img className='img2' src={mediaTransfer ? 'https://cdn-icons-png.flaticon.com/512/5720/5720465.png' : 'https://cdn-icons-png.flaticon.com/512/5720/5720464.png'} alt='toggle'/>
        </button>

        <button className="action-btn" onClick={handleNetworkConnectionToggle}>
          <div className='text2'>Network & Connection</div>
          <img className='img3' src={networkConnection ? 'https://cdn-icons-png.flaticon.com/512/5720/5720465.png' : 'https://cdn-icons-png.flaticon.com/512/5720/5720464.png'} alt='toggle'/>
        </button>
      </div>
    </div>
  );
};

export default QuickActions;