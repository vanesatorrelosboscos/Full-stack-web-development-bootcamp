const buttons = document.querySelectorAll('.drum');
const soundMap = {
    'w': 'tom-1.mp3',
    'a': 'tom-2.mp3',
    's': 'tom-3.mp3',
    'd': 'tom-4.mp3',
    'j': 'snare.mp3',
    'k': 'crash.mp3',
    'l': 'kick-bass.mp3'
};

function makeSound(key) {
    const soundFile = soundMap[key];

    if (soundFile) {
        const audio = new Audio(`./sounds/${soundFile}`);
        audio.play();
        buttonAnimation(key);
    } else {
        console.log(key);
    }
}

function buttonAnimation(currentKey) {
    const activeButton = document.querySelector(`.${currentKey}`);

    activeButton.classList.add('pressed');
    setTimeout(() => {
        activeButton.classList.remove('pressed');
    }, 100);
}

buttons.forEach(button => {
    button.addEventListener('click', () => makeSound(button.innerHTML));
});

document.addEventListener('keydown', e => makeSound(e.key));