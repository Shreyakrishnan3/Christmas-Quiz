// CHRISTMAS QUIZ QUESTIONS

const questions = [

    {
        question: "When is Christmas celebrated?",
        options: [
            "December 24",
            "December 25",
            "December 31",
            "January 1"
        ],
        answer: 1
    },

    {
        question: "Where was Jesus born?",
        options: [
            "Jerusalem",
            "Nazareth",
            "Bethlehem",
            "Rome"
        ],
        answer: 2
    },

    {
        question: "What is the traditional colour of Santa Claus's suit?",
        options: [
            "Blue",
            "Green",
            "Red",
            "Yellow"
        ],
        answer: 2
    },

    {
        question: "Which animal is traditionally associated with pulling Santa's sleigh?",
        options: [
            "Horse",
            "Reindeer",
            "Camel",
            "Elephant"
        ],
        answer: 1
    },

    {
        question: "What do children traditionally hang near the fireplace?",
        options: [
            "Gloves",
            "Hats",
            "Stockings",
            "Scarves"
        ],
        answer: 2
    },

    {
        question: "Which plant is commonly associated with Christmas decorations?",
        options: [
            "Rose",
            "Holly",
            "Sunflower",
            "Lotus"
        ],
        answer: 1
    },

    {
        question: "What is the name of the famous snowman in the Christmas song?",
        options: [
            "Olaf",
            "Frosty",
            "Jack",
            "Snowy"
        ],
        answer: 1
    },

    {
        question: "How many reindeer are traditionally named in the famous poem 'A Visit from St. Nicholas'?",
        options: [
            "Six",
            "Seven",
            "Eight",
            "Nine"
        ],
        answer: 2
    },

    {
        question: "Which country is credited with popularizing the Christmas tree tradition?",
        options: [
            "Germany",
            "France",
            "India",
            "Japan"
        ],
        answer: 0
    },

    {
        question: "What is traditionally placed at the top of a Christmas tree?",
        options: [
            "Bell",
            "Star",
            "Candy cane",
            "Ribbon"
        ],
        answer: 1
    }

];


// VARIABLES

let currentQuestion = 0;

let userAnswers = [];


// GET HTML ELEMENTS

const welcomeScreen = document.getElementById("welcomeScreen");

const quizArea = document.getElementById("quizArea");

const resultScreen = document.getElementById("resultScreen");

const startBtn = document.getElementById("startBtn");

const questionNumber = document.getElementById("questionNumber");

const questionText = document.getElementById("questionText");

const optionsContainer = document.getElementById("optionsContainer");

const prevBtn = document.getElementById("prevBtn");

const nextBtn = document.getElementById("nextBtn");

const finalScore = document.getElementById("finalScore");

const restartBtn = document.getElementById("restartBtn");

const reviewBtn = document.getElementById("reviewBtn");

const reviewContainer = document.getElementById("reviewContainer");


// START QUIZ

startBtn.addEventListener("click", function () {

    welcomeScreen.style.display = "none";

    quizArea.style.display = "block";

    resultScreen.style.display = "none";

    currentQuestion = 0;

    userAnswers = [];

    showQuestion();

});


// DISPLAY QUESTION

function showQuestion() {

    const q = questions[currentQuestion];


    // Update progress bar

    const progress = document.getElementById("progressBar");

    progress.style.width =
        ((currentQuestion + 1) / questions.length) * 100 + "%";


    // Display question number

    questionNumber.textContent =
        "Question " + (currentQuestion + 1) +
        " of " + questions.length;


    // Display question

    questionText.textContent = q.question;


    // Clear previous options

    optionsContainer.innerHTML = "";


    // Create answer buttons

    q.options.forEach(function (option, index) {

        const button = document.createElement("button");

        button.textContent = option;

        button.className = "option-btn";


        // Highlight previously selected answer

        if (userAnswers[currentQuestion] === index) {

            button.classList.add("selected");

        }


        // Select answer

        button.addEventListener("click", function () {

            userAnswers[currentQuestion] = index;

            showQuestion();

        });


        optionsContainer.appendChild(button);

    });


    // Disable Previous button on first question

    prevBtn.disabled = currentQuestion === 0;


    // Change Next button to Finish Quiz on last question

    if (currentQuestion === questions.length - 1) {

        nextBtn.textContent = "Finish Quiz";

    } else {

        nextBtn.textContent = "Next";

    }

}


// PREVIOUS BUTTON

prevBtn.addEventListener("click", function () {

    if (currentQuestion > 0) {

        currentQuestion--;

        showQuestion();

    }

});


// NEXT BUTTON

nextBtn.addEventListener("click", function () {

    // Check whether an answer is selected

    if (userAnswers[currentQuestion] === undefined) {

        alert("Please select an answer before proceeding!");

        return;

    }


    // Move to next question

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        showQuestion();

    } else {

        showResult();

    }

});


// DISPLAY FINAL RESULT

function showResult() {

    let score = 0;


    // Calculate score

    questions.forEach(function (q, index) {

        if (userAnswers[index] === q.answer) {

            score++;

        }

    });


    // Hide quiz screen

    quizArea.style.display = "none";


    // Show result screen

    resultScreen.style.display = "block";


    // Performance message

    let message = "";

    if (score >= 8) {

        message = "Excellent! You are a Christmas expert! 🎄";

    } else if (score >= 5) {

        message = "Good job! Keep learning! ⭐";

    } else {

        message = "Nice try! Better luck next time! 🎅";

    }


    // Display final score

    finalScore.innerHTML =
        "Your Score: " + score + " / " + questions.length +
        "<br><br>" + message;


    // Clear old review

    reviewContainer.innerHTML = "";

}


// REVIEW ANSWERS

reviewBtn.addEventListener("click", function () {

    reviewContainer.innerHTML = "";


    questions.forEach(function (q, index) {

        const selected = userAnswers[index];

        const correct = q.answer;


        // Create review card

        const reviewItem = document.createElement("div");

        reviewItem.className = "review-item";


        let resultHTML = `
            <h3>Question ${index + 1}: ${q.question}</h3>
        `;


        // Check whether answer is correct

        if (selected === correct) {

            resultHTML += `
                <p class="correct-answer">✓ Correct!</p>

                <p>Your answer: ${q.options[selected]}</p>
            `;

        } else {

            resultHTML += `
                <p class="wrong-answer">✗ Incorrect</p>

                <p>Your answer: ${selected === undefined
                    ? "Not answered"
                    : q.options[selected]}</p>

                <p class="correct-answer">
                    Correct answer: ${q.options[correct]}
                </p>
            `;

        }


        reviewItem.innerHTML = resultHTML;

        reviewContainer.appendChild(reviewItem);

    });

});


// RESTART QUIZ

restartBtn.addEventListener("click", function () {

    currentQuestion = 0;

    userAnswers = [];


    // Clear previous review

    reviewContainer.innerHTML = "";


    // Show welcome screen

    resultScreen.style.display = "none";

    quizArea.style.display = "none";

    welcomeScreen.style.display = "block";

});