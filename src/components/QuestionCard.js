// src/components/QuestionCard.js
import React from 'react';
import Choices from './Choices';

const QuestionCard = ({ question, choices, onChoiceSelect }) => {
  return (
    <div className="question-card">
      <h2>{question}</h2>
      <Choices choices={choices} onChoiceSelect={onChoiceSelect} />
    </div>
  );
};

export default QuestionCard;
