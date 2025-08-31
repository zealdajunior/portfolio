let elements = [
    { selector: ".sub-detail h1", text: "My portfolio" },
    { selector: ".sub-detail1 h1", text: "sudo : TERMINAL_Z" },
    { selector: ".sub-detail2 h1", text: "Name : Zealda Junior Nintia" }
];

function typeWriter(element, text, speed, callback) {
    element.textContent = '';
    let index = 0;
    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        } else {
            if (callback) callback();
        }
    }
    type();
}

function startTyping() {
    let delay = 0;
    elements.forEach((item, i) => {
        setTimeout(() => {
            let el = document.querySelector(item.selector);
            typeWriter(el, item.text, 50, () => {
                
            });
        }, delay);
        delay += item.text.length * 50 + 500; 
    });
}

if (document.querySelector(".sub-detail h1")) {
    startTyping();
}

// Mode Toggle
const toggleButton = document.getElementById('mode-toggle');
if (toggleButton) {
    toggleButton.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
    });
}
