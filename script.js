
    const questionEl = document.getElementById('question');
    const answersEl = document.getElementById('answers');
    const resultEl = document.getElementById('result');

    let questions = [];
    let current = 0;
    let score = 0;

    async function fetchQuestions() {
      const res = await fetch('https://opentdb.com/api.php?amount=5&type=multiple');
      const data = await res.json();
      questions = data.results;
      showQuestion();
    }

    function decodeHTML(html) {
      const txt = document.createElement('textarea');
      txt.innerHTML = html;
      return txt.value;
    }

    function showQuestion() {
      if (current >= questions.length) {
        questionEl.textContent = 'Quiz Complete!';
        answersEl.innerHTML = '';
        resultEl.textContent = `Your score: ${score} / ${questions.length}`;
        return;
      }

      const q = questions[current];
      const allAnswers = [...q.incorrect_answers, q.correct_answer]
        .map(decodeHTML)
        .sort(() => Math.random() - 0.5);

      questionEl.innerHTML = `<strong>Q${current + 1}:</strong> ${decodeHTML(q.question)}`;
      answersEl.innerHTML = '';

      allAnswers.forEach(answer => {
        const btn = document.createElement('button');
        btn.textContent = answer;
        btn.onclick = () => {
          if (answer === decodeHTML(q.correct_answer)) score++;
          current++;
          showQuestion();
        };
        answersEl.appendChild(btn);
      });

      resultEl.textContent = '';
    }

    fetchQuestions();

    const restartBtn = document.getElementById('restart');

function showQuestion() {
  if (current >= questions.length) {
    questionEl.textContent = 'Quiz Complete!';
    answersEl.innerHTML = '';
    resultEl.textContent = `Your score: ${score} / ${questions.length}`;
    restartBtn.style.display = 'block'; // Show restart button
    return;
  }

  restartBtn.style.display = 'none'; // Hide during quiz
  const q = questions[current];
  const allAnswers = [...q.incorrect_answers, q.correct_answer]
    .map(decodeHTML)
    .sort(() => Math.random() - 0.5);

  questionEl.innerHTML = `<strong>Q${current + 1}:</strong> ${decodeHTML(q.question)}`;
  answersEl.innerHTML = '';

  allAnswers.forEach(answer => {
    const btn = document.createElement('button');
    btn.textContent = answer;
    btn.onclick = () => {
      if (answer === decodeHTML(q.correct_answer)) score++;
      current++;
      showQuestion();
    };
    answersEl.appendChild(btn);
  });

  resultEl.textContent = '';
}

restartBtn.onclick = () => {
  current = 0;
  score = 0;
  fetchQuestions(); // Reload new questions
};

 