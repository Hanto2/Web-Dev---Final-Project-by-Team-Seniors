const typingText = document.getElementById('typing-text');

const messages = [
    "PHISHAWARE", 
    "An Informative Platform on Phishing Attacks."
];

let messageIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {
    const currentMessage = messages[messageIndex];

    if (deleting) {
        typingText.textContent = currentMessage.substring(0, characterIndex - 1);

        characterIndex--;
    } else {
        typingText.textContent = currentMessage.substring(0, characterIndex + 1);
        characterIndex++;
    }

    let speed = deleting? 40 : 90;

    if (!deleting && characterIndex === currentMessage.legnth) {
        deleting = true;
        speed = 1500;
    } else if (deleting && characterIndex === 0) {
        deleting =false;
        messageIndex = (messageIndex + 1) % messages.length;
        speed = 400
    }
    setTimeout(typeEffect, speed);
}

typeEffect();