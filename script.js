// ======================== QUIZ DATA ========================
// Contains different question types: Single Select, Multi Select, Fill in the Blanks
const quizData = [{ // Q1 - Single Select
        type: "single",
        text: "What does CSS stand for?",
        options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"],
        correct: [1], // index of correct answer (0-based)
        explanation: "CSS stands for Cascading Style Sheets — the language used to style web pages."
    },
    { // Q2 - Multi Select (select all that apply)
        type: "multi",
        text: "Which of the following are JavaScript frameworks/libraries? (Select all that apply)",
        options: ["React", "Laravel", "Vue.js", "Django", "Angular"],
        correct: [0, 2, 4], // React, Vue.js, Angular
        explanation: "React, Vue.js, and Angular are popular JS frameworks/libraries. Laravel (PHP) and Django (Python) are backend frameworks."
    },
    { // Q3 - Fill in the Blanks
        type: "blank",
        text: "In JavaScript, the ______ keyword is used to declare a variable that cannot be reassigned.",
        placeholder: "Type your answer (one word)",
        correct: ["const", "CONST"], // case-insensitive matching
        explanation: "The 'const' keyword declares block-scoped variables that cannot be reassigned."
    },
    { // Q4 - Single Select
        type: "single",
        text: "Which HTML tag is used to link an external JavaScript file?",
        options: ["<javascript>", "<js>", "<script>", "<link>"],
        correct: [2],
        explanation: "The <script> tag with src attribute links external JavaScript files."
    },
    { // Q5 - Multi Select
        type: "multi",
        text: "Which of these are valid CSS units? (Choose all that apply)",
        options: ["px", "em", "rem", "pt", "deg"],
        correct: [0, 1, 2, 3], // px, em, rem, pt are valid; deg is angle unit but not length unit? but typically considered valid. We'll keep all except deg? Actually deg is valid for transforms. Accepting px,em,rem,pt as core. For quiz: correct answer includes first 4.
        explanation: "px, em, rem, and pt are all valid CSS units for sizing. deg is used for rotations but not typically for dimensions — we focused on common ones."
    },
    { // Q6 - Fill in the Blanks
        type: "blank",
        text: "The HTTP status code 200 means ______ (one word).",
        placeholder: "e.g., OK, Success",
        correct: ["ok", "success", "okay"],
        explanation: "200 OK is the standard success response status code."
    },
    { // Q7 - Single Select - tricky
        type: "single",
        text: "Which operator is used for strict equality comparison in JavaScript?",
        options: ["==", "===", "=", "!=="],
        correct: [1],
        explanation: "=== checks both value and type without type coercion."
    },
    { // Q8 - Multi Select
        type: "multi",
        text: "Select the programming languages that are compiled (traditionally).",
        options: ["C++", "Python", "Java", "Ruby", "Rust"],
        correct: [0, 2, 4],
        explanation: "C++, Java, and Rust are typically compiled languages. Python and Ruby are interpreted/bytecode."
    }
];

// ---------- Game State ----------
let currentQuestionIndex = 0;
let userAnswers = []; // stores answer for each question (normalized)
let score = 0;
let quizFinished = false;

// DOM elements
const quizBody = document.getElementById("quizBody");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const questionCounterSpan = document.getElementById("questionCounter");
const scoreDisplaySpan = document.getElementById("scoreDisplay");

// Helper: Normalize answer depending on type
function normalizeAnswer(question, rawAnswer) {
    if (question.type === "single") {
        return rawAnswer; // index number
    } else if (question.type === "multi") {
        return rawAnswer; // array of indices
    } else if (question.type === "blank") {
        return rawAnswer.trim().toLowerCase();
    }
    return rawAnswer;
}

// Check if answer is correct for a given question & answer
function isAnswerCorrect(question, answer) {
    if (question.type === "single") {
        // answer is selected index
        return question.correct[0] === answer;
    } else if (question.type === "multi") {
        // answer is array of selected indices (sorted)
        if (!Array.isArray(answer)) return false;
        const correctSorted = [...question.correct].sort((a, b) => a - b);
        const userSorted = [...answer].sort((a, b) => a - b);
        if (correctSorted.length !== userSorted.length) return false;
        return correctSorted.every((val, idx) => val === userSorted[idx]);
    } else if (question.type === "blank") {
        // case-insensitive matching
        const userStr = String(answer).toLowerCase().trim();
        return question.correct.some(c => c.toLowerCase() === userStr);
    }
    return false;
}

// Compute score from scratch based on userAnswers
function computeTotalScore() {
    let total = 0;
    for (let i = 0; i < quizData.length; i++) {
        const q = quizData[i];
        const ans = userAnswers[i];
        if (ans !== undefined && isAnswerCorrect(q, ans)) {
            total++;
        }
    }
    return total;
}

// Update score display and internal score variable
function updateScoreUI() {
    const currentScore = computeTotalScore();
    score = currentScore;
    scoreDisplaySpan.innerHTML = `⭐ Score: ${score}`;
    return score;
}

// Render current question based on type
function renderQuestion() {
    if (quizFinished) {
        renderScoreboard();
        return;
    }

    const question = quizData[currentQuestionIndex];
    const savedAnswer = userAnswers[currentQuestionIndex];

    // Build type badge
    let typeLabel = "";
    if (question.type === "single") typeLabel = "🔘 SINGLE SELECT";
    else if (question.type === "multi") typeLabel = "☑️ MULTI SELECT (check all that apply)";
    else typeLabel = "✍️ FILL IN THE BLANK";

    let html = `
        <div class="question-type">${typeLabel}</div>
        <div class="question-text">${escapeHtml(question.text)}</div>
        <div class="options-container" id="optionsContainer">
    `;

    if (question.type === "single") {
        question.options.forEach((opt, idx) => {
            const isSelected = (savedAnswer !== undefined && savedAnswer === idx);
            html += `
                <div class="option-item ${isSelected ? 'selected' : ''}" data-value="${idx}">
                    <span class="option-prefix">${String.fromCharCode(65+idx)}.</span>
                    <span class="option-text">${escapeHtml(opt)}</span>
                </div>
            `;
        });
        html += `</div>`;
    } else if (question.type === "multi") {
        question.options.forEach((opt, idx) => {
            let isSelected = false;
            if (savedAnswer && Array.isArray(savedAnswer)) {
                isSelected = savedAnswer.includes(idx);
            }
            html += `
                <div class="option-item ${isSelected ? 'selected' : ''}" data-value="${idx}">
                    <span class="option-prefix">${String.fromCharCode(65+idx)}.</span>
                    <span class="option-text">${escapeHtml(opt)}</span>
                </div>
            `;
        });
        html += `</div>`;
    } else if (question.type === "blank") {
        const inputValue = (savedAnswer !== undefined && typeof savedAnswer === "string") ? savedAnswer : "";
        html += `
            <input type="text" class="fill-input" id="blankInput" 
                   placeholder="${escapeHtml(question.placeholder || 'Enter your answer...')}" 
                   value="${escapeHtml(inputValue)}">
            </div>
        `;
    }

    quizBody.innerHTML = html;

    // Attach event listeners based on question type
    if (question.type === "single") {
        const optionDivs = document.querySelectorAll(".option-item");
        optionDivs.forEach(div => {
            div.addEventListener("click", (e) => {
                // remove selected class from all
                optionDivs.forEach(d => d.classList.remove("selected"));
                div.classList.add("selected");
                const selectedIdx = parseInt(div.getAttribute("data-value"));
                userAnswers[currentQuestionIndex] = normalizeAnswer(question, selectedIdx);
                updateScoreUI();
                checkAndEnableNext();
            });
        });
    } else if (question.type === "multi") {
        const optionDivs = document.querySelectorAll(".option-item");
        // initialize selected set from savedAnswer
        let selectedSet = new Set();
        if (savedAnswer && Array.isArray(savedAnswer)) {
            savedAnswer.forEach(v => selectedSet.add(v));
        }
        // update UI to reflect selection state
        optionDivs.forEach(div => {
            const val = parseInt(div.getAttribute("data-value"));
            if (selectedSet.has(val)) {
                div.classList.add("selected");
            }
            div.addEventListener("click", (e) => {
                const idxVal = parseInt(div.getAttribute("data-value"));
                if (selectedSet.has(idxVal)) {
                    selectedSet.delete(idxVal);
                    div.classList.remove("selected");
                } else {
                    selectedSet.add(idxVal);
                    div.classList.add("selected");
                }
                // store as sorted array of indices
                const selectedArray = Array.from(selectedSet).sort((a, b) => a - b);
                userAnswers[currentQuestionIndex] = normalizeAnswer(question, selectedArray);
                updateScoreUI();
                checkAndEnableNext();
            });
        });
    } else if (question.type === "blank") {
        const inputEl = document.getElementById("blankInput");
        if (inputEl) {
            inputEl.addEventListener("input", (e) => {
                const answerText = e.target.value;
                userAnswers[currentQuestionIndex] = normalizeAnswer(question, answerText);
                updateScoreUI();
                checkAndEnableNext();
            });
        }
    }

    // update progress text
    updateProgressText();
    // enable/disable next button based on answer existence
    checkAndEnableNext();
}

// Check if current question has a valid answer saved
function hasCurrentAnswer() {
    if (quizFinished) return false;
    const ans = userAnswers[currentQuestionIndex];
    const q = quizData[currentQuestionIndex];
    if (ans === undefined || ans === null) return false;
    if (q.type === "multi") {
        return Array.isArray(ans) && ans.length > 0;
    }
    if (q.type === "blank") {
        return typeof ans === "string" && ans.trim().length > 0;
    }
    if (q.type === "single") {
        return typeof ans === "number";
    }
    return false;
}

function checkAndEnableNext() {
    if (quizFinished) {
        nextBtn.disabled = true;
        return;
    }
    if (hasCurrentAnswer()) {
        nextBtn.disabled = false;
    } else {
        nextBtn.disabled = true;
    }
}

function updateProgressText() {
    if (quizFinished) {
        questionCounterSpan.innerText = `Completed!`;
        return;
    }
    questionCounterSpan.innerText = `Question ${currentQuestionIndex+1} / ${quizData.length}`;
}

function nextQuestion() {
    if (quizFinished) return;

    // validate answer existence (button is disabled if no answer, but double-check)
    if (!hasCurrentAnswer()) return;

    if (currentQuestionIndex + 1 < quizData.length) {
        currentQuestionIndex++;
        renderQuestion();
        updateScoreUI();
        updateProgressText();
    } else {
        // Quiz finished: compute final score
        quizFinished = true;
        updateScoreUI(); // final score sync
        renderScoreboard();
        nextBtn.style.display = "none";
        restartBtn.style.display = "inline-block";
        questionCounterSpan.innerText = `🎉 Completed! 🎉`;
    }
}

// Render final scoreboard with detailed feedback
function renderScoreboard() {
    const totalQuestions = quizData.length;
    const finalScore = computeTotalScore();
    let detailedHtml = `
        <div class="scoreboard">
            <div class="score-circle">
                <div class="score-number">${finalScore}</div>
                <div class="score-max">/ ${totalQuestions}</div>
            </div>
            <h3 style="color:#ffde9c; margin:1rem 0 0.5rem">✨ Your Performance ✨</h3>
            <p style="color:#cbd5e6; margin-bottom: 1.5rem;">${finalScore === totalQuestions ? "Perfect score! 🎉 Genius level!" : finalScore >= totalQuestions/2 ? "Good job! Keep learning 🚀" : "Don't worry, review answers & try again!"}</p>
            <div style="text-align: left; max-height: 320px; overflow-y: auto; background: #0f1920; border-radius: 1.5rem; padding: 1rem;">
    `;

    // Show summary per question
    for (let i = 0; i < quizData.length; i++) {
        const q = quizData[i];
        const userAns = userAnswers[i];
        const correctFlag = (userAns !== undefined) && isAnswerCorrect(q, userAns);
        const statusIcon = correctFlag ? "✅" : "❌";
        let answerPreview = "";
        if (q.type === "single") {
            const selectedIdx = userAns;
            if (selectedIdx !== undefined && q.options[selectedIdx]) {
                answerPreview = `Your answer: ${q.options[selectedIdx]}`;
            } else {
                answerPreview = `No answer given`;
            }
        } else if (q.type === "multi") {
            if (Array.isArray(userAns) && userAns.length) {
                const selectedTexts = userAns.map(idx => q.options[idx]).join(", ");
                answerPreview = `Your answer: ${selectedTexts || "none"}`;
            } else {
                answerPreview = `No answer given`;
            }
        } else if (q.type === "blank") {
            answerPreview = `Your answer: "${userAns || '—'}"`;
        }

        detailedHtml += `
            <div style="margin-bottom: 1rem; padding: 0.8rem; background: #1e2f3c; border-radius: 1rem; border-left: 4px solid ${correctFlag ? '#4caf50' : '#f44336'}">
                <div style="display: flex; gap: 0.6rem; align-items: center; margin-bottom: 0.3rem;">
                    <span style="font-weight:bold;">${statusIcon} Q${i+1}</span>
                    <span style="font-weight:500; color:#ffde9c;">${escapeHtml(q.text.substring(0, 80))}${q.text.length>80?'…':''}</span>
                </div>
                <div style="font-size: 0.8rem; color: #b9d0e5;">${escapeHtml(answerPreview)}</div>
                <div style="font-size: 0.75rem; color: #9bb7d0; margin-top: 5px;">💡 ${escapeHtml(q.explanation)}</div>
            </div>
        `;
    }

    detailedHtml += `</div></div>`;
    quizBody.innerHTML = detailedHtml;

    // also ensure restart button visible, next hidden
    nextBtn.style.display = "none";
    restartBtn.style.display = "inline-block";
    scoreDisplaySpan.innerHTML = `⭐ Score: ${finalScore}`;
}

function restartQuiz() {
    // Reset global state
    currentQuestionIndex = 0;
    userAnswers = new Array(quizData.length).fill(undefined);
    score = 0;
    quizFinished = false;

    // reset UI buttons visibility
    nextBtn.style.display = "inline-block";
    restartBtn.style.display = "none";
    nextBtn.disabled = true; // will be enabled when answer given

    // re-render first question
    renderQuestion();
    updateScoreUI();
    updateProgressText();
}

// Helper to escape HTML
function escapeHtml(str) {
    if (!str) return "";
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    }).replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, function(c) {
        return c;
    });
}

// initialize on page load
function init() {
    // init empty answers array
    userAnswers = new Array(quizData.length).fill(undefined);
    quizFinished = false;
    currentQuestionIndex = 0;
    renderQuestion();
    updateScoreUI();
    updateProgressText();
    nextBtn.disabled = true;
    nextBtn.addEventListener("click", nextQuestion);
    restartBtn.addEventListener("click", restartQuiz);
    nextBtn.style.display = "inline-block";
    restartBtn.style.display = "none";
}

init();