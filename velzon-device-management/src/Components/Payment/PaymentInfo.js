

import React from 'react';

const PaymentInfo = ({ paymentInfo }) => {

  const {
    price = "45670",
    downPayment = "0",
    rateOfInterest = "2500",
    loanAmount = "2500",
    emiPerMonth = "2316"
  } = paymentInfo || {};

  return (
    <div className="card payment-info">
      <h2 className="card-title">EMI/Payment Information</h2>
            
      <div className="info-container">
        <div className="info-item" >
          <span className="info-label">Price</span>
          <span className="btn btn-light">${price}</span>
        </div>

        <div className="info-item">
          <span className="info-label">Down Payment</span>
          <span className="btn btn-light">{downPayment}</span>
        </div>

        <div className="info-item">
          <span className="info-label">Rate of Interest</span>
          <span className="btn btn-light">{rateOfInterest}</span>
        </div>

        <div className="info-item">
          <span className="info-label">Loan Amount</span>
          <span className="btn btn-light">{loanAmount}</span>
        </div>

        <div className="info-item">
          <span className="info-label">Pending Amount</span>
          <span className="btn btn-light">Male</span>
        </div>

        <div className="info-item">
          <span className="info-label">Tenure</span>
          <span className="btn btn-light">Male</span>
        </div>

        <div className="info-item">
          <span className="info-label">Emi Per Month</span>
          <span className="btn btn-light highlight">{emiPerMonth}</span>
        </div>
      </div>
    </div>
  );
};

export default PaymentInfo;