function getAnswer() {

    let question = document.getElementById("question").value.toLowerCase();
    let answer = document.getElementById("answer");

    if (question.includes("hello") || question.includes("hi")) {
        answer.innerText = "Hello! Welcome to our FAQ Chatbot.";
    }

    else if (question.includes("name")) {
        answer.innerText = "I am an FAQ Chatbot.";
    }

    else if (question.includes("help")) {
        answer.innerText = "Sure! I am here to help you.";
    }

    else if (question.includes("course")) {
        answer.innerText = "We offer different online courses.";
    }

    else if (question.includes("contact")) {
        answer.innerText = "You can contact our support team.";
    }

    else if (question.includes("thank")) {
        answer.innerText = "You're welcome!";
    }

    else {
        answer.innerText = "Sorry, I don't know that answer. Please try another question.";
    }
}