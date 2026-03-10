const API_KEY = "AIzaSyBGyT5i-VI8Vzs04I0VRLXnfKnTJUBaKaU"

function handleKey(e) {

    if (e.key === "Enter") {
        sendMessage();
    }

}

function addMessage(text, type) {

    const chatBox = document.getElementById("chatBox");

    const msg = document.createElement("div");

    msg.className = "message " + type;

    /* Markdown Render */

    msg.innerHTML = marked.parse(text);

    chatBox.appendChild(msg);

    chatBox.scrollTop = chatBox.scrollHeight;

}

async function sendMessage() {

    const input = document.getElementById("userInput");

    let message = input.value.trim();

    if (message === "") return;

    addMessage(message, "user");

    input.value = "";

    /* Typing */

    const typing = document.createElement("div");

    typing.className = "message bot";

    typing.id = "typing";

    typing.innerHTML = "LLM is thinking...";

    document.getElementById("chatBox").appendChild(typing);

    try {

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [{ text: message }]
                        }
                    ]
                })
            }
        );

        const data = await response.json();

        document.getElementById("typing").remove();

        let reply = "No response";

        if (data.candidates) {
            reply = data.candidates[0].content.parts[0].text;
        }

        addMessage(reply, "bot");

    } catch (error) {

        document.getElementById("typing").remove();

        addMessage("Error connecting AI", "bot");

        console.log(error);

    }

}

function newChat() {

    document.getElementById("chatBox").innerHTML = "";

}