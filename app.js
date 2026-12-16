import { questions } from "./questions.js";

const questionCount = document.querySelector(".quiz__card-question-count");
const questionLength = document.querySelector(".quiz__card-question-length");
const pointsCount = document.querySelector(".quiz__card-point");
const progressBar = document.querySelector("progress");
const questionText = document.querySelector(".quiz__card-question");
const answersWrapper = document.querySelector(".quiz__card-answer-wrapper");
const subText = document.querySelector(".quiz__card-sub-text");
const nextQuestionBtn = document.querySelector(".quiz__card-next-question");
const quizResult = document.querySelector(".quiz__result");
const quizResultPoints = document.querySelector(".quiz__result-points");
const quizResultTotal = document.querySelector(".quiz__result-total");
const quizCard = document.querySelector(".quiz__card");
const restartButton = document.querySelector(".quiz__result-restart");

let questionNumber = 0;
let points = 0;

const renderQuestion = function (questionsArray) {
  answersWrapper.textContent = "";
  const question = questionsArray[questionNumber];

  progressBar.value = questionNumber + 1;
  progressBar.max = questionsArray.length;
  questionCount.textContent = questionNumber + 1;
  questionLength.textContent = questionsArray.length;
  questionText.textContent = question.question;
  subText.textContent = "Wybierz jedną odpowiedź";

  const html = question.answers
    .map((answers, index) => {
      return `
        <button class="quiz__card-button" type="button" data-answer-index="${index}">
            <span class="quiz__card-answer-text">${answers}</span>
            <span class="quiz__card-answer-status" hidden></span>
        </button>
    `;
    })
    .join("");

  nextQuestionBtn.textContent =
    questionNumber + 1 === questionsArray.length
      ? "Pokaż wynik"
      : "Następne pytanie";

  nextQuestionBtn.disabled = true;
  answersWrapper.insertAdjacentHTML("afterbegin", html);
};

const checkAnswer = function (clickedAnswer, questionsArray) {
  const clickedId = Number(clickedAnswer.dataset.answerIndex);
  const correctAnswerId = questionsArray[questionNumber].correctAnswerIndex;
  const statusAnswer = clickedAnswer.querySelector(".quiz__card-answer-status");
  const correctAnswer = answersWrapper.querySelector(
    `[data-answer-index="${correctAnswerId}"]`,
  );
  const correctStatusAnswer = correctAnswer.querySelector(
    ".quiz__card-answer-status",
  );
  const answers = answersWrapper.querySelectorAll(".quiz__card-button");
  correctAnswer.classList.add("correct-answer");
  correctStatusAnswer.textContent = "Poprawna";
  correctStatusAnswer.hidden = false;

  if (clickedId === correctAnswerId) {
    markCorrectAnswer(statusAnswer, subText);
  } else {
    markWrongAnswer(statusAnswer, subText, clickedAnswer);
  }

  nextQuestionBtn.disabled = false;
  answers.forEach((answer) => (answer.disabled = true));
};

const markCorrectAnswer = function (status, subText) {
  subText.textContent = "Twoja odpowiedź jest poprawna";
  points += 1;
  renderPoints();
};

const markWrongAnswer = function (status, subText, clicked) {
  clicked.classList.add("your-answer");
  status.hidden = false;
  status.textContent = "Twój wybór";
  subText.textContent = "Twoja odpowiedź jest błędna ";
};

const renderPoints = function () {
  pointsCount.textContent = points;
};

const handleContinue = function () {
  if (questionNumber + 1 === questions.length) {
    endQuiz();
  } else {
    questionNumber += 1;
    renderQuestion(questions);
  }
};

const endQuiz = function () {
  quizResult.hidden = false;
  quizCard.hidden = true;
  quizResultPoints.textContent = points;
  quizResultTotal.textContent = questions.length;
};

const resetQuiz = function () {
  quizResult.hidden = true;
  quizCard.hidden = false;
  questionNumber = 0;
  points = 0;
  renderQuestion(questions);
  renderPoints();
};

answersWrapper.addEventListener("click", function (e) {
  const clickedAnswer = e.target.closest(".quiz__card-button");
  if (!clickedAnswer) return;

  checkAnswer(clickedAnswer, questions);
});

nextQuestionBtn.addEventListener("click", handleContinue);
restartButton.addEventListener("click", resetQuiz);
renderQuestion(questions);
