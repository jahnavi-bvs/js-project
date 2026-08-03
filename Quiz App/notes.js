const quizContainer = document.getElementById("quiz-container");
const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options-container");
const submitButton = document.getElementById("submit-button");
const feedbackElement = document.getElementById("feedback");
const scoreElement = document.getElementById("score");

//1. Get the elements from the Dom
// const - div name ,  element = id !

let currentQuestionIndex = 0;
let score = 0;

//2. Create an array of quiz questions
const quizQuestions = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    correctAnswer: "Paris",
  },

  {
    question: "What is the capital of Telangana?",
    options: ["Hyderabad", "Bangalore", "Chennai", "Mumbai"],
    correctAnswer: "Hyderabad",
  },
];

//3. Load the first question
function loadQuestion() {
  const currentQuestion = quizQuestions[currentQuestionIndex];
  questionElement.textContent = currentQuestion.question; //4. Display the question text
  optionsContainer.innerHTML = ""; //5. Clear previous options

  currentQuestion.options.forEach((options, index) => {
    //6. Create buttons for each option [ option, index] - parametrs of the loop
    const optionButton = document.createElement("button"); //7. Create a botton element - <button></button>
    optionButton.textContent = options; //8. Set the button text to the option -<button>France</button>
    optionButton.onclick = function () {
      selectAnswer(options, currentQuestion.correctAnswer);
    };
    optionsContainer.appendChild(optionButton); //9. Add the button to the options container - <div id="options-container"><button>France</button></div>
    // Add it to the html web page !
  });
}

function selectAnswer(selectedOption, correctAnswer) {
  if (selectedOption === correctAnswer) {
    feedbackElement.textContent = "Correct!";
    score++;
  } else {
    feedbackElement.textContent =
      "Incorrect. The correct answer is : " + correctAnswer;
  }
  currentQuestionIndex++;
  if (currentQuestionIndex < quizQuestions.length) {
    loadQuestion();
  } else {
    endQuiz();
  }
}

//12. Score and feedback.
function endQuiz() {
  quizContainer.innerHTML = `<h2>Quiz Completed!</h2>
  <p>Final Score: ${score} / ${quizQuestions.length}</p>`;
}

function submitAnswer() {
  const selectedOption = document.querySelector('input[name="option"]:checked'); //10. Get the selected option.
  if (selectedOption) {
    selectAnswer(
      selectedOption.value,
      quizQuestions[currentQuestionIndex].correctAnswer,
    );
  }
}
//11. Executed onlt if the user selects the option.
//selected option value , correct answer will go to the function select answer.
// Function "select answer" is execcuted here - when the useer clicks the button.
//sumbit the answer - inside - select answer func operates !!

loadQuestion();
