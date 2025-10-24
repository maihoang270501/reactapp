// src/components/Choices.js
import React from 'react';

const Choices = ({ choices, onChoiceSelect }) => {
  return (
    <div className="choices">
      {choices.map((choice, index) => (
        <button key={index} onClick={() => onChoiceSelect(choice)}>
          {choice}
        </button>
      ))}
    </div>
  );
};

export default Choices;
