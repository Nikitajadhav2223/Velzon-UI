
import React, { useState } from 'react';
import './velzondevicemgmt.css';
import Sidebar from '../Components/SideBar/Sidebar';
import Navbar from '../Components/Navbar/Navbar';
import QuickActions from '../Components/QuickAction/QuickAction';
import DeviceInfo from '../Components/DeviceInfo/DeviceInfo';
import LocationCard from '../Components/Location/LocationCard';
import PaymentInfo from '../Components/Payment/PaymentInfo';
import PaymentSchedule from '../Components/PaymentSchedule/PaymentSchedule';



const VelzonDeviceManagement = () => {
  const [activeNav, setActiveNav] = useState('devices');
  const [deviceLocked, setDeviceLocked] = useState(false);

 
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'devices', label: 'Device Management' },
    { id: 'finance', label: 'My Finance' },
  ];

  // Data for PaymentInfo component
  const paymentInfoData = {
    price: "45670",
    downPayment: "0",
    rateOfInterest: "2500",
    loanAmount: "2500",
    pendingAmount: "12000",
    tenure: "12 months",
    emiPerMonth: "2316"
  };

  // Data for PaymentSchedule component
  const paymentScheduleData = [
   
    { id: 1, emiDate: '16 Dec 2021', paymentDate: 'NA', mode: 'NA', principal: 'NA', interest: '1996', status: 'Unpaid' },
    { id: 2, emiDate: '16 Dec 2021', paymentDate: 'NA', mode: 'NA', principal: 'NA', interest: '1996', status: 'Unpaid' },
    { id: 3, emiDate: '16 Dec 2021', paymentDate: 'NA', mode: 'NA', principal: 'NA', interest: '1996', status: 'Unpaid' },
    { id: 4, emiDate: '16 Dec 2021', paymentDate: 'NA', mode: 'NA', principal: 'NA', interest: '1996', status: 'Unpaid' },
    { id: 5, emiDate: '16 Dec 2021', paymentDate: 'NA', mode: 'NA', principal: 'NA', interest: '1996', status: 'Unpaid' },
    { id: 6, emiDate: '16 Dec 2021', paymentDate: 'NA', mode: 'NA', principal: 'NA', interest: '1996', status: 'Unpaid' },
    { id: 7, emiDate: '16 Dec 2021', paymentDate: 'NA', mode: 'NA', principal: 'NA', interest: '1996', status: 'Unpaid' },
  ];
  
  const handleLockUnlock = () => {
    setDeviceLocked(!deviceLocked);
  };

  return (
    <div className="velzon-container">
     
      <Sidebar                                              
        menuItems={menuItems} 
        activeNav={activeNav} 
        setActiveNav={setActiveNav} 
      />

      <div className="main-content">
        <Navbar />                                         
        <div className="content-wrapper">
         
          <QuickActions
            deviceLocked={deviceLocked} 
            onLockUnlock={handleLockUnlock} 
          />

          <div className="content-row">
            <DeviceInfo />
            <LocationCard/>
          </div>
          
          <PaymentInfo paymentInfo={paymentInfoData} />
          <PaymentSchedule scheduleData={paymentScheduleData} />
        </div>
      </div>
    </div>
  );
};

export default VelzonDeviceManagement;