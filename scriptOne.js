// function for sending a message 
const sendMessage = () => {
    // getting the user input element 
    const inputElement = document.getElementById("user-input");
    
    // extracting user message text from inputElement 
    const messageText = inputElement.value.trim();

    // making sure that a blank message must not be sent 
    if (messageText !== "") {
        // creating a div element 
        const messageDiv = document.createElement("div");

        // adding css to the message using JS 
        messageDiv.classList.add("user-message");

        // extracting text content in div element 
        messageDiv.textContent = messageText;

        // getting the chatbox 
        const chatBox = document.getElementById("chat-box");
        // appending messageDiv into the chatBox section 
        chatBox.appendChild(messageDiv);

        setTimeout(() => {
        chatBox.scrollTop = chatBox.scrollHeight;
        }, 10);
        // making sure that the input element is empty after sending 
        inputElement.value = "";
        showTypingIndicator();

        setTimeout(() => {
            hideTypingIndicator();
            const botResponse = generateBotResponse(messageText);
            displayBotMessage(botResponse);
            scrollToBottom();
        }, 1500);
    }
};

// Function for showing typing indicator 
const showTypingIndicator = () => {
    if (document.getElementById("typing-indicator")) return;
    const botTypingDiv = document.createElement("div");
    botTypingDiv.id = "typing-indicator";
    botTypingDiv.className = "typing-indicator";
    botTypingDiv.textContent = "Bot is typing...";
    
    const chatBox = document.getElementById("chat-box");
    chatBox.appendChild(botTypingDiv);

    scrollToBottom();
};

// function for hiding tying indicator 
const hideTypingIndicator = () => {
    const indicator = document.getElementById("typing-indicator");
    if (indicator) {
        indicator.remove();
    }
};

// Function to Generate Bot Response 
const generateBotResponse = (messageText) => {
    const message = messageText.toLowerCase();

    if (message.includes("hello") || message.includes('hi')) {
        return "Hello, How can I assist you?";
    } else if (message.includes("how are you")) {
        return "I'm doing well, thanks for asking. How about you?";
    } else if (message.includes("i am fine")) {
        return "That's good to hear, how can I assist you?";
    } else if (message.includes("name")) {
        return "I'm your Chatbot Assistant!"
    } else {
        return "I'm still learning, try asking about my name and greet me"
    }
};

// Function to display bot message 
const displayBotMessage = (text) => {
    const chatBox = document.getElementById("chat-box");
    
    const messageDiv = document.createElement("div");

    messageDiv.className = "bot-message";
    messageDiv.textContent = text;

    chatBox.appendChild(messageDiv);
    
    scrollToBottom();
};

const scrollToBottom = () => {
    const chatBox = document.getElementById("chat-box");
    requestAnimationFrame(() => {
        chatBox.scrollTop = chatBox.scrollHeight;
    });
};
// Event Listener to send message using click 
document.getElementById("send-btn").addEventListener('click', sendMessage);

// Event Listener to send message using enter key 
document.getElementById("user-input").addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        sendMessage();
    }
});
