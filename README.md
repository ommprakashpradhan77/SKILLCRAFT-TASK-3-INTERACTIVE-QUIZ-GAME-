<div align="center">
  <h1>🎯 QUIZ ARENA</h1>
  <p><b>Interactive • Multi-Format • Challenge Yourself!</b></p>
  
  <p>
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
    <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  </p>
</div>

<br>

## 📌 Overview

**Quiz Arena** is a fully interactive, multi-format quiz game designed to test your knowledge with varied question types. Built with pure HTML, CSS, and vanilla JavaScript, it tracks your answers dynamically, calculates real-time score updates, and provides comprehensive feedback upon completion!

---

## ✨ Features

- **🧠 Multi-Format Questions**:
  - `🔘 Single Select`: Choose the best answer from multiple choices.
  - `☑️ Multi Select`: Check all boxes that apply.
  - `✍️ Fill in the Blanks`: Type your answers directly.
- **⚡ Real-time Feedback**: Your score updates persistently as you navigate through the questions.
- **📊 Detailed Scoreboard**: See exactly where you excelled and where you need review, complete with explanations for each question.
- **🎨 Modern UI/UX**: Enjoy smooth transitions, hover effects, and a responsive, aesthetic gradient design.

---

## 🎮 Gameplay Instructions

1. **Answer Questions**: 
   - Choose options or type your answers depending on the current question's format.
2. **Next Question**: 
   - Click the **`Next Question →`** button that appears once you've provided an answer.
3. **Finish & Review**:
   - At the end, review your final score and read through the detailed explanations for each question.
4. **Play Again**:
   - Hit **`🔄 Restart Quiz`** to try for a better score!

---

## 🛠️ Customization

Editing the quiz is incredibly easy! Just open `script.js` and modify the `quizData` array.

Each question object can be customized with these core properties:

```javascript
{
    type: "single", // Formats: "single", "multi", or "blank"
    text: "Your question string here?",
    options: ["Option A", "Option B", "Option C"], // Required for "single"/"multi"
    placeholder: "Type your answer...", // Shown for "blank" types
    correct: [0], // Correct indices for "single"/"multi" OR accepted string matches for "blank"
    explanation: "Feedback shown to the user on the results page."
}
```

---

## 📁 File Structure

```text
📦 Quiz Arena
 ┣ 📜 index.html  # Main layout and structure of the app
 ┣ 📜 style.css   # Styling, layout, and visual animations
 ┗ 📜 script.js   # Core application logic and state management
```

---

<div align="center">
  <p><b>Enjoy testing your knowledge! 🚀</b></p>
  <sub>Created with 💻 and ❤️</sub>
</div>
