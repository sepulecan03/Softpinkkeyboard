const correctPassword = "1724"; // password
let input = "";

const screen = document.getElementById('screen');
const hint = document.getElementById('hint');
const backspace = document.getElementById('backspace');
const enter = document.getElementById('enter');
const continueBtn = document.getElementById('continue');
const numButtons = document.querySelectorAll('.num');

numButtons.forEach(button => {
    button.addEventListener('click', () => {
        input += button.textContent;
        screen.textContent = '*'.repeat(input.length);
        hint.style.display = "none"; // hide hint while typing
        button.classList.add("pop");
        setTimeout(() => button.classList.remove("pop"), 100); // pop animation
    });
});

backspace.addEventListener('click', () => {
    if(backspace.textContent === "⬅️") {
        input = input.slice(0, -1);
        screen.textContent = '*'.repeat(input.length);
        hint.style.display = "none";
    } else {
        // reset
        input = "";
        screen.textContent = "Enter Password";
        backspace.textContent = "⬅️";
        hint.style.display = "none";
    }
});

enter.addEventListener('click', () => {
    if(input === correctPassword) {
        screen.textContent = "Welcome!";
        continueBtn.style.display = "inline-block";
        backspace.style.display = "none";
        enter.style.display = "none";
        hint.style.display = "none";
    } else {
        screen.textContent = "Wrong! Try Again.";
        backspace.textContent = "🔄"; // reset icon
        hint.textContent = "Hint: The day we started dating."; // updated grammar
        hint.style.display = "block";
    }
});

continueBtn.addEventListener('click', () => {
    alert("Continuing to next step...");
});