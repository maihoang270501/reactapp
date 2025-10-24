// src/App.js
import React, { useState } from 'react';
import NavBar from './components/NavBar';
import QuestionCard from './components/QuestionCard';

const App = () => {
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const question = "What is the capital of France?";
  const choices = ["Paris", "London", "Rome", "Berlin"];

  const handleChoiceSelect = (choice) => {
    setSelectedAnswer(choice);
  };

  return (
    <div>
      <NavBar />
      <QuestionCard 
        question={question}
        choices={choices}
        onChoiceSelect={handleChoiceSelect}
      />
      {selectedAnswer && <p>You selected: {selectedAnswer}</p>}
    </div>
  );
};

export default App;
