function calculate() {
let total = 0;

if (document.getElementById('parking').checked) {
total += 15;
}

if (document.getElementById('transfer').checked) {
total += 30;
}

if (document.getElementById('late').checked) {
total += 25;
}

document.getElementById('total').innerText = total;
}

document.querySelectorAll('input').forEach(el => {
el.addEventListener('change', calculate);
});

function toggleChat() {
const widget = document.getElementById('chatWidget');
widget.style.display = widget.style.display === "block" ? "none" : "block";
}
