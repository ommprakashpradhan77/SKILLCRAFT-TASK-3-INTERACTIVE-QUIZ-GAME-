===========================================
   QUIZ ARENA - Interactive Quiz Game
===========================================

📌 OVERVIEW
A fully interactive, multi-format quiz game supporting:
- Single Select Questions
- Multi Select (check all that apply)
- Fill in the Blanks

The app tracks answers, calculates a real-time score, and shows detailed feedback with explanations at the end.

📁 FILES
- index.html   : Main structure of the quiz
- style.css    : Modern gradient design, responsive layout
- script.js    : All quiz logic, state management, and rendering

🎮 GAMEPLAY
- Answer each question according to its type:
   • Single Select: Click one option.
   • Multi Select: Click multiple options (toggle selection).
   • Fill in the Blanks: Type your answer in the text field.
- Click "Next Question" after answering each question.
- At the end, view your total score and a detailed breakdown with correct answers & explanations.
- Use the "Restart Quiz" button to play again.

✨ FEATURES
- Real-time score update
- Persistent answers while navigating
- Detailed final scoreboard with per-question analysis
- Smooth UI transitions and hover effects
- Fully responsive (works on mobile/tablet)

💡 CUSTOMIZATION
You can modify quizData array in script.js to add/remove questions, change types, or adjust correct answers.
Each question object supports:
   type: "single" / "multi" / "blank"
   text: question string
   options: array of strings (for single/multi)
   placeholder: for blank type
   correct: array of indices (for single/multi) or array of accepted strings (for blank)
   explanation: short explanation shown in results.

Enjoy testing your knowledge! 🎯