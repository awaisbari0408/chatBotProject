// function for sending a message 
const sendMessage = async () => {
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

        setTimeout( async () => {
            hideTypingIndicator();
            
            const botResponse = await fetchGeminiResponse(messageText);
            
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

// Function to Generate Bot Response using API
const fetchGeminiResponse = async (messageText) => {
    const apiKey = "";
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

    try {
        const response = await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json"},
            body: JSON.stringify({
                contents: [{ parts: [{ text: messageText }] }]
            })
        });

        if (!response.ok) throw new Error (`API Error: ${response.status}`);

        const data = await response.json();
        return data?.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't understand that.";
    } catch (error) {
        console.error("Gemini API Error: ", error);
        return "Sorry, I'm having trouble connecting right now. Please try again later."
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
