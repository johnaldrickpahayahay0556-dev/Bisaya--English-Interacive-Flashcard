const questions = [
    {
        word: "H_l_s",
        definition: "Someone who is arrogant.",
        answer: "Hilas"
    },
    {
        word: "K_g_h_n",
        definition: "A hardworking person.",
        answer: "Kugihan"
    },
    {
        word: "M_l_n_w_n",
        definition: "A peaceful and calm person.",
        answer: "Malinawon"
    },
    {
        word: "M_p_n_ngg__n",
        definition: "Someone who is caring and loving.",
        answer: "Mapinanggaon"
    },
    {
        word: "P_n_ngk_m_t",
        definition: "Working hard to reach a goal.",
        answer: "Paningkamot"
    },
    {
        word: "P_gl__m",
        definition: "Having hope for the future.",
        answer: "Paglaum"
    },
    {
        word: "T_n_d-_n_y",
        definition: "Being honest and sincere.",
        answer: "Tinud-anay"
    },
    {
        word: "B_sk_g",
        definition: "Strong and healthy.",
        answer: "Baskog"
    },
    {
        word: "P_ng_nd_y",
        definition: "A dream or ambition.",
        answer: "Pangandoy"
    },
    {
        word: "P_n_l_ngg_",
        definition: "Someone who is deeply loved.",
        answer: "Pinalangga"
    }
];

let current = 0;

// Store the user's answers
let userAnswers = new Array(questions.length).fill("");

window.onload = function () {
    showQuestion();
};

function showQuestion() {

    document.getElementById("questionNumber").innerHTML =
        "Question " + (current + 1) + " of " + questions.length;

    document.getElementById("word").innerHTML =
        questions[current].word;

    document.getElementById("definition").innerHTML =
        questions[current].definition;

    // Display previously entered answer
    document.getElementById("answer").value =
        userAnswers[current];

    document.getElementById("result").innerHTML = "";
}


// Save the current answer
function saveAnswer() {

    userAnswers[current] =
        document.getElementById("answer").value.trim();
}


// Next Question
function nextQuestion() {

    saveAnswer();

    if (current < questions.length - 1) {

        current++;
        showQuestion();

    }
}


// Previous Question
function previousQuestion() {

    saveAnswer();

    if (current > 0) {

        current--;
        showQuestion();

    }
}


// Submit ALL answers
function submitGame() {

    // Save the current question's answer
    saveAnswer();

    // Check if every question has an answer
    for (let i = 0; i < questions.length; i++) {

        if (userAnswers[i].trim() === "") {

            document.getElementById("result").style.color = "red";

            document.getElementById("result").innerHTML =
                "⚠ Please answer all questions before submitting.";

            // Go to the unanswered question
            current = i;
            showQuestion();

            return;
        }
    }


    // Reset score
    let score = 0;


    // Check ALL answers
    for (let i = 0; i < questions.length; i++) {

        if (
            userAnswers[i].toLowerCase() ===
            questions[i].answer.toLowerCase()
        ) {
            score++;
        }
    }


    // Result message
    let message = "";

    if (score === 10) {

        message = "🏆 Perfect Score! Excellent Job!";

    } else if (score >= 8) {

        message = "🎉 Congratulations! Great Work!";

    } else if (score >= 5) {

        message = "👍 Good Job! Keep Practicing!";

    } else {

        message = "💪 Nice Try! Practice Again to Improve.";

    }


    // Display final score
    document.querySelector(".game-container").innerHTML = `

        <h1>${message}</h1>

        <h2>Your Score</h2>

        <h1>${score} / ${questions.length}</h1>

        <button onclick="location.reload()">
            Play Again
        </button>

        <br><br>

        <button onclick="window.location.href='index.html'">
            Back to Home
        </button>

    `;
}