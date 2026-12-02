# JavaScript Quiz Program

This is a simple quiz program made with JavaScript. It asks the user 5 questions one by one using pop-up boxes, checks each answer, and shows the final score at the end.

## What I Did

1. **Made an array of questions.** I created an array called `quizQuestions`. Each item is an object with a `question` and its correct `answer`.
2. **Made a function called `runQuiz()`.** It runs the whole quiz.
3. **Used a score variable.** I started `score` at 0 and added 1 for every correct answer.
4. **Used a for loop.** The loop goes through every question in the array one by one.
5. **Took input with `prompt()`.** This shows a box where the user types the answer.
6. **Checked the answer.** I used `toLowerCase()` and `trim()` so capital letters and extra spaces do not matter. For example, "Paris", "paris" and " PARIS " are all accepted.
7. **Showed the result with `alert()`.** It shows "Correct!" for a right answer. For a wrong answer it shows "Wrong!" along with the correct answer.
8. **Showed the final score.** After all questions, an alert shows the score out of the total number of questions.
9. **Called `runQuiz()`.** This starts the quiz.

## Questions in the Quiz

1. What is the capital of France?
2. Which planet is known as the Red Planet?
3. What is 5 + 7?
4. Who is President of Russia?
5. Which language is used for web development?

## Output

- A prompt box asks each question.
- An alert says "Correct!" or "Wrong! The correct answer is ...".
- At the end an alert shows: "Quiz Over! Your final score is X out of 5".

## Concepts Used

- Arrays and objects
- Functions
- Variables (`const`, `let`)
- For loop
- If / else condition
- `prompt()` and `alert()`
- String methods: `toLowerCase()` and `trim()`
- Template literals (`${}`)

## How to Run

1. Open the website in the browser.
2. Press `F12` to open Developer Tools and go to the **Console** tab.
3. Paste the code and press Enter.
4. Answer the questions in the pop-up boxes.

## What I Learned

- How to store data in an array of objects.
- How to loop through an array.
- How to take input from the user and check it.
- How to make the answer check case-insensitive.

## Author

Bhumika Kumari 
B.Tech, KR Mangalam University
