const quiz = [
    {
        question: "Kalig-on means:",
        choices: ["Weakness", "Durability", "Happiness", "Kindness"],
        correct: 1
    },
    {
        question: "Katilingban means:",
        choices: ["Community", "School", "River", "Family"],
        correct: 0
    },
    {
        question: "Masinabtanon means:",
        choices: ["Understanding", "Proud", "Brave", "Careless"],
        correct: 0
    },
    {
        question: "Mapainubsanon means:",
        choices: ["Humble", "Rich", "Fast", "Angry"],
        correct: 0
    },
    {
        question: "Matinud-anon means:",
        choices: ["Honest", "Lazy", "Intelligent", "Friendly"],
        correct: 0
    },
    {
        question: "Kasinatian means:",
        choices: ["Experience", "Promise", "Family", "Strength"],
        correct: 0
    },
    {
        question: "Panimalay means:",
        choices: ["Household", "Market", "Hospital", "Classroom"],
        correct: 0
    },
    {
        question: "Panalipod means:",
        choices: ["Danger", "Protection", "Friendship", "Success"],
        correct: 1
    },
    {
        question: "Pagkamatinumanon means:",
        choices: ["Obedience", "Courage", "Patience", "Honesty"],
        correct: 0
    },
    {
        question: "Pagmatngon means:",
        choices: ["Carefulness", "Laziness", "Honesty", "Success"],
        correct: 0
    }
];

let current = 0;

// Store the user's answers
let userAnswers = new Array(quiz.length).fill(null);

function showQuestion() {

    document.getElementById("questionNumber").innerHTML =
        "Question " + (current + 1) + " of " + quiz.length;

    document.getElementById("question").innerHTML =
        quiz[current].question;

    let html = "";

    for (let i = 0; i < quiz[current].choices.length; i++) {

        let checked = "";

        if (userAnswers[current] == i) {
            checked = "checked";
        }

        html += `
            <label>
                <input 
                    type="radio" 
                    name="choice" 
                    value="${i}" 
                    ${checked}
                    onchange="saveAnswer()"
                >
                ${quiz[current].choices[i]}
            </label>
        `;
    }

    document.getElementById("choices").innerHTML = html;

    document.getElementById("result").innerHTML = "";
}


// Save the selected answer
function saveAnswer() {

    let selected = document.querySelector(
        'input[name="choice"]:checked'
    );

    if (selected) {
        userAnswers[current] = Number(selected.value);
    }
}


// Move to next question
function nextQuestion() {

    saveAnswer();

    if (current < quiz.length - 1) {
        current++;
        showQuestion();
    }
}


// Move to previous question
function previousQuestion() {

    saveAnswer();

    if (current > 0) {
        current--;
        showQuestion();
    }
}


// Submit the entire quiz
function submitQuiz() {

    saveAnswer();

    // Check if all questions are answered
    let unanswered = userAnswers.includes(null);

    if (unanswered) {

        document.getElementById("result").style.color = "red";

        document.getElementById("result").innerHTML =
            "⚠ Please answer all questions before submitting.";

        return;
    }

    let score = 0;

    // Check all answers
    for (let i = 0; i < quiz.length; i++) {

        if (userAnswers[i] === quiz[i].correct) {
            score++;
        }
    }

    // Show final result
    let message = "";

    if (score === 10) {
        message = "🏆 Perfect Score!";
    } 
    else if (score >= 8) {
        message = "🎉 Excellent Work!";
    } 
    else if (score >= 5) {
        message = "👍 Good Job!";
    } 
    else {
        message = "💪 Keep Practicing!";
    }

    document.querySelector(".quiz-container").innerHTML = `
        <div class="quiz-result">
            <h2>Quiz Completed!</h2>

            <h1>${score} / ${quiz.length}</h1>

            <h3>${message}</h3>

            <p>
                You answered all ${quiz.length} questions.
            </p>

            <button onclick="location.reload()">
                Try Again
            </button>
        </div>
    `;
}


document.addEventListener("DOMContentLoaded", showQuestion);