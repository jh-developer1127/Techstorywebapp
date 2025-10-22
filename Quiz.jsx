// Quiz.jsx
import React, { useState } from "react";

const quizData = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    answer: "Paris",
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Venus", "Jupiter"],
    answer: "Mars",
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "C++", "Python"],
    answer: "CSS",
  },
  {
    question: "In React, which hook is used to add state to functional components?",
    options: ["useState", "useEffect", "useContext", "useReducer"],
    answer: "useState",
  },
  
];

const Quiz = () => {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (questionIndex, option) => {
    setAnswers({ ...answers, [questionIndex]: option });
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const score = Object.keys(quizData).reduce((total, index) => {
    const i = parseInt(index);
    return total + (answers[i] === quizData[i].answer ? 1 : 0);
  }, 0);

  const styles = {
    container: {
      backgroundColor: "#f8f9fa",
      padding: "20px",
      maxWidth: "700px",
      margin: "30px auto",
      borderRadius: "10px",
      boxShadow: "0 0 10px rgba(0,0,0,0.1)",
      fontFamily: "Arial, sans-serif",
    },
    questionCard: {
      backgroundColor: "#fff",
      borderRadius: "8px",
      padding: "15px",
      marginBottom: "20px",
      border: "1px solid #ddd",
    },
    questionText: {
      fontSize: "18px",
      fontWeight: "bold",
      marginBottom: "10px",
    },
    option: {
      padding: "10px",
      border: "1px solid #ddd",
      borderRadius: "6px",
      marginBottom: "8px",
      cursor: "pointer",
      transition: "0.2s",
    },
    selected: {
      backgroundColor: "#d0ebff",
      border: "1px solid #007bff",
    },
    correct: {
      backgroundColor: "#d4edda",
      border: "1px solid #28a745",
    },
    wrong: {
      backgroundColor: "#f8d7da",
      border: "1px solid #dc3545",
    },
    submitButton: {
      display: "block",
      margin: "25px auto",
      padding: "10px 20px",
      border: "none",
      borderRadius: "5px",
      backgroundColor: "#007bff",
      color: "#fff",
      cursor: "pointer",
      fontSize: "16px",
    },
    resultText: {
      textAlign: "center",
      fontSize: "20px",
      fontWeight: "bold",
      marginBottom: "20px",
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={{ textAlign: "center" }}>React Quiz</h2>
      {quizData.map((q, i) => (
        <div key={i} style={styles.questionCard}>
          <p style={styles.questionText}>
            {i + 1}. {q.question}
          </p>

          {q.options.map((option, index) => {
            const selected = answers[i] === option;
            const isCorrect = submitted && option === q.answer;
            const isWrong =
              submitted && selected && option !== q.answer;

            return (
              <div
                key={index}
                style={{
                  ...styles.option,
                  ...(selected ? styles.selected : {}),
                  ...(isCorrect ? styles.correct : {}),
                  ...(isWrong ? styles.wrong : {}),
                }}
                onClick={() => !submitted && handleSelect(i, option)}
              >
                {option}
              </div>
            );
          })}

          {submitted && (
            <p style={{ marginTop: "8px" }}>
              Correct Answer:{" "}
              <span style={{ color: "#28a745", fontWeight: "bold" }}>
                {q.answer}
              </span>
            </p>
          )}
        </div>
      ))}

      {!submitted ? (
        <button style={styles.submitButton} onClick={handleSubmit}>
          Submit Quiz
        </button>
      ) : (
        <div style={styles.resultText}>
          You scored {score} / {quizData.length}
        </div>
      )}
    </div>
  );
};

export default Quiz;
