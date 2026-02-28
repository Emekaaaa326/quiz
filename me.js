const questions = [
    {
        question: "what is your name",
        answer: [
            {text: "emeka", correct: true},
            {text: "fish", correct: false},
            {text: "blue", correct: false},
            {text: "strike", correct: false},
        ]
    },
    {
        question: "how old are you",
        answer: [
            {text: 4, correct: true},
            {text: 43, correct: false},
            {text: 35, correct: false},
            {text: 90, correct: false},
        ]
    },
    {
        question: "what is your surname",
        answer: [
            {text: "uzoma", correct: false},
            {text: "fish", correct: false},
            {text: "blue", correct: false},
            {text: "strike", correct: true},
        ]
    },
    {
        question: "lucky pet name",
        answer: [
            {text: "emeka", correct: false},
            {text: "fish", correct: false},
            {text: "blue", correct: true},
            {text: "strike", correct: false},
        ]
    }

]


const questElement = document.getElementById("question");
const answers = document.getElementById("answerbtn");
const next = document.getElementById("nextbtn");


let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    next.innerHTML = "Next"
    // calling a function
    showQuestion();
}

function showQuestion(){
    // calling  a function
    resetState();


    let currentQuestion = questions[currentQuestionIndex];
    let questNo = currentQuestionIndex + 1;
    questElement.innerHTML = questNo + ". " + currentQuestion.question;

    currentQuestion.answer.forEach(answer =>{
        // console.log(currentQuestion.answers)
        const button = document.createElement("button")
            button.innerHTML = answer.text;
            button.classList.add('btn');
            answers.appendChild(button)
            // console.log(answerbtn)
            if(answer.correct){
                answer.dataset.correct = answer.correct
            }
            button.addEventListener("click", selectAnswer);


    })
} 
// this function remove the previous answers 

function resetState() {
    next.style.display = "none";
    while(answers.firstChild) {
        answers.removeChild(answers.firstChild);
    }
}


function selectAnswer() {
    const selectBtn = e.target;
    const isCorrect = selectBtn.dataset.correct === "true";
    if (isCorrect){
        selectBtn.classList.add("correct");
    }else{
         selectBtn.classList.add("incorrect");
    }
}


startQuiz();




















