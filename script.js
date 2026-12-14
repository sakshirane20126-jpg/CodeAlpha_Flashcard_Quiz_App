
let flashcards = [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language."
    },
    {
        question: "What is CSS?",
        answer: "CSS is used to style web pages."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript makes websites interactive."
    }
];

let currentIndex = 0;

function displayCard() {
    document.getElementById("question").innerText =
        flashcards[currentIndex].question;

    document.getElementById("answer").innerText =
        flashcards[currentIndex].answer;

    document.getElementById("answer").style.display = "none";
}

function showAnswer() {
    document.getElementById("answer").style.display = "block";
}

function nextCard() {
    currentIndex++;

    if (currentIndex >= flashcards.length) {
        currentIndex = 0;
    }

    displayCard();
}

function previousCard() {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = flashcards.length - 1;
    }

    displayCard();
}

function addCard() {
    let question = document.getElementById("newQuestion").value;
    let answer = document.getElementById("newAnswer").value;

    if (question.trim() === "" || answer.trim() === "") {
        alert("Please enter question and answer!");
        return;
    }

    flashcards.push({
        question: question,
        answer: answer
    });

    currentIndex = flashcards.length - 1;

    document.getElementById("newQuestion").value = "";
    document.getElementById("newAnswer").value = "";

    displayCard();

    alert("Flashcard added successfully!");
}

displayCard();

function editCard() {
    let question = prompt("Edit Question:", flashcards[currentIndex].question);

    if (question === null || question.trim() === "") {
        return;
    }

    let answer = prompt("Edit Answer:", flashcards[currentIndex].answer);

    if (answer === null || answer.trim() === "") {
        return;
    }

    flashcards[currentIndex].question = question;
    flashcards[currentIndex].answer = answer;

    displayCard();
    alert("Flashcard updated successfully!");
}

function deleteCard() {
    if (flashcards.length <= 1) {
        alert("At least one flashcard is required.");
        return;
    }

    if (confirm("Are you sure you want to delete this card?")) {
        flashcards.splice(currentIndex, 1);

        currentIndex = 0;
        displayCard();

        alert("Flashcard deleted!");
    }
}

// Create Edit and Delete buttons
let editBtn = document.createElement("button");
editBtn.innerText = "Edit Card";
editBtn.onclick = editCard;

let deleteBtn = document.createElement("button");
deleteBtn.innerText = "Delete Card";
deleteBtn.onclick = deleteCard;

document.querySelector(".navigation").append(editBtn, deleteBtn);
