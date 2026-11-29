const chatbot = document.getElementsByClassName("chatbot")[0];
const chatbotButton = document.getElementsByClassName("chatbot-button")[0];
const chatbotQuestion = document.getElementsByClassName("chatbot-question")[0];

chatbotButton.addEventListener("click", event => {
    if (chatbot.classList.contains("hidden")) {
        chatbot.classList.remove("hidden");
    } else {
        chatbot.classList.add("hidden");
    }
});

chatbotQuestion.addEventListener("keypress", event => {
	if (event.key === "Enter") {
		const userQuestion = chatbotQuestion.value;

		alert("Sending request (not at all, tkt) : " + userQuestion);

		chatbotQuestion.value = "";
	}
});