// src/components/ResultCard.js
import React from 'react';

const ResultCard = ({ answer }) => {
  return (
    <div className="result-card">
      <h3>Your Answer: {answer}</h3>
      <p>Thank you for completing the test!</p>
    </div>
  );
};

export default ResultCard;
