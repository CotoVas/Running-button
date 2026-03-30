const container = document.getElementById('container');
const btn = document.getElementById('btn');
const counter = document.getElementById('counter');

let attempts = 0;
let completed = false;

function randomPos() {
    const maxX = container.clientWidth - btn.offsetWidth;
    const maxY = container.clientHeight - btn.offsetHeight;

    if (attempts >= 3) {
        btn.style.transition = '0.8s ease';
    } else {
        btn.style.transition = '0.4s ease';
    }

    if (maxX > 0 && maxY > 0) {
        btn.style.left = Math.random() * maxX + 'px';
        btn.style.top = Math.random() * maxY + 'px';
    }
}

function updateUI() {
    counter.textContent = attempts;
    if (completed) {
        btn.textContent = 'Поймал :)';
        btn.style.background = '#2ed573';
    } else if (attempts >= 5) {
        btn.textContent = 'Лови скорее!';
        btn.style.background = '#ffd000';
    } else {
        btn.textContent = 'Поймай меня';
        btn.style.background = '#ff4757';
    }
}

btn.onmouseenter = () => {
    if (completed || attempts >= 5) return;
    attempts++;
    updateUI();
    if (attempts < 5) randomPos();
};

btn.onclick = () => {
    if (completed) return;
    
    if (attempts >= 5) {
        completed = true;
        updateUI();
    }
};

document.getElementById('resetBtn').onclick = () => {
    completed = false;
    attempts = 0;
    updateUI();
    randomPos();
};

randomPos();
updateUI();
