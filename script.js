// Assignment 4: Prompt Quizzer - A Quiz Game

// 1. Create an array of quiz questions and answers
const quizQuestions = [
    {
        question: "What is the capital of India?",
        answer: "delhi"
    },
    {
        question: "Which language is used for web development?",
        answer: "javascript"
    },
    {
        question: "How many days are there in a week?",
        answer: "7"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 10 + 20?",
        answer: "30"
    },
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },
    {
        question: "Which keyword declares a constant in JavaScript?",
        answer: "const"
    },
    {
        question: "How many sides does a triangle have?",
        answer: "3"
    },
    {
        question: "Which company developed JavaScript?",
        answer: "netscape"
    },
    {
        question: "What is the full form of CSS?",
        answer: "cascading style sheets"
    }
];

// 2. Function to run the quiz
function runQuiz() {

    // 3. Initialize score
    let score = 0;

    alert("Welcome to the JavaScript Quiz Game!");

    // 4. Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // 5. Take user input
        let userAnswer = prompt(
            "Question " + (i + 1) + ":\n" +
            quizQuestions[i].question
        );

        // 6. Handle empty input
        if (userAnswer === null) {
            alert("Quiz cancelled!");
            return;
        }

        // 7. Normalize the input
        userAnswer = userAnswer.toLowerCase().trim();

        // 8. Check the answer
        if (userAnswer === quizQuestions[i].answer) {

            score++;

            // 9. Correct answer feedback
            alert("Correct Answer! Well Done!");

        } else {

            // 10. Wrong answer feedback
            alert(
                "Wrong Answer!\nCorrect Answer: " +
                quizQuestions[i].answer
            );
        }
    }

    // 11. Calculate percentage
    let percentage = (score / quizQuestions.length) * 100;

    // 12. Display final result
    alert(
        "QUIZ COMPLETED!\n\n" +
        "Total Questions: " + quizQuestions.length +
        "\nCorrect Answers: " + score +
        "\nWrong Answers: " + (quizQuestions.length - score) +
        "\nYour Score: " + percentage + "%"
    );

    console.log("Quiz Completed!");
    console.log("Total Questions:", quizQuestions.length);
    console.log("Correct Answers:", score);
    console.log("Wrong Answers:", quizQuestions.length - score);
    console.log("Final Percentage:", percentage + "%");
}

// 13. Start the quiz
runQuiz();