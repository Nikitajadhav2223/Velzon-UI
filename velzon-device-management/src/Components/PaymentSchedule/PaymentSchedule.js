

import React from 'react';
import './PaymentSchedule.css';

const PaymentSchedule = ({ scheduleData }) => {
 
  const defaultScheduleData = [
  
    { id: 1, emiDate: '16 Dec 2021', paymentDate: 'NA', mode: 'NA', principal: 'NA', interest: '1996', status: 'Unpaid' },
    { id: 2, emiDate: '16 Dec 2021', paymentDate: 'NA', mode: 'NA', principal: 'NA', interest: '1996', status: 'Unpaid' },
    { id: 3, emiDate: '16 Dec 2021', paymentDate: 'NA', mode: 'NA', principal: 'NA', interest: '1996', status: 'Unpaid' },
    { id: 4, emiDate: '16 Dec 2021', paymentDate: 'NA', mode: 'NA', principal: 'NA', interest: '1996', status: 'Unpaid' },
    { id: 5, emiDate: '16 Dec 2021', paymentDate: 'NA', mode: 'NA', principal: 'NA', interest: '1996', status: 'Unpaid' },
    { id: 6, emiDate: '16 Dec 2021', paymentDate: 'NA', mode: 'NA', principal: 'NA', interest: '1996', status: 'Unpaid' },
    { id: 7, emiDate: '16 Dec 2021', paymentDate: 'NA', mode: 'NA', principal: 'NA', interest: '1996', status: 'Unpaid' },
  ];
  
  const data = scheduleData || defaultScheduleData;
  
  const handleRecordPayment = (id) => {
    console.log(`Record payment for EMI ID: ${id}`);

  };

  return (
    <div className="card payment-schedule">
      <h2 className="card-title">EMI/Payment Schedule</h2>
      
      <div className="table-container">
        <table className="schedule-table">
          <thead>
            <tr>
              <th>EMI Date</th>
              <th>Payment Date</th>
              <th>Mode</th>
              <th>Principal Amount</th>
              <th>Interest Amount</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.id}>
                <td>{row.emiDate}</td>
                <td>{row.paymentDate}</td>
                <td>{row.mode}</td>
                <td>{row.principal}</td>
                <td>{row.interest}</td>
                <td>
                  <span className={`status-badge ${row.status.toLowerCase()}`}>
                    {row.status}
                  </span>
                </td>
                <td>
                  
                  {row.status === 'Unpaid' && (
                    <button 
                      className="record-btn"
                      onClick={() => handleRecordPayment(row.id)}
                    >
                      Record
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentSchedule;