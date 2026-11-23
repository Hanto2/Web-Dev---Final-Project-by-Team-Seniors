const typingText = document.getElementById('typing-text');

const message = "PHISHAWARE";

let characterIndex = 0;

function typeEffect() {

    if (characterIndex < message.length) {
        typingText.textContent = message.substring(0, characterIndex + 1);
        characterIndex++;
        setTimeout(typeEffect, 100);
    }
}

typeEffect();
