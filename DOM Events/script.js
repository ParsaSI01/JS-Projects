const button = document.querySelector('#button');

function onMouseClick() {
    window.alert('You Clicked The Button!');
}

// button.onclick = onMouseClick;

button.addEventListener('mouseenter', function () {
    button.style.backgroundColor = 'hsl(0, 100%, 50%)';
    button.classList.add('mouse-enter');
    button.classList.remove('mouse-out');
});

button.addEventListener('mouseout', function () {
    button.style.backgroundColor = 'hsl(39, 100%, 50%)';
    button.classList.add('mouse-out');
    button.classList.remove('mouse-enter');
});
