const quizQuestions = [
  { question: "What is the capital of India?", answer: "new delhi" },
  { question: "Which planet is known as the Red Planet?", answer: "mars" },
  { question: "What is 5 + 7?", answer: "12" },
  { question: "Who is the President of Russia?", answer: "vladimir putin" },
  { question: "Which language is used for web development?", answer: "javascript" }
];

function runQuiz() {
  let score = 0;

  for (const item of quizQuestions) {
    const userAnswer = prompt(item.question);

    if (userAnswer === null) {
      alert("Quiz cancelled!");
      return;
    }

    if (userAnswer.trim().toLowerCase() === item.answer) {
      score += 1;
      alert("Correct!");
    } else {
      alert("Incorrect. The answer is: " + item.answer);
    }
  }

  alert(`Quiz over! Your score is ${score} out of ${quizQuestions.length}.`);
}

runQuiz();