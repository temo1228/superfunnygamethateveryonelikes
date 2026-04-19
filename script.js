const gameButton = document.getElementById('gameButton');
const scoreDisplay = document.getElementById('score');
const boingSound = document.getElementById('boingSound');

let score = 0;
let moveInterval;
let wasClicked = false;

function getRandomPosition() {
    const buttonWidth = gameButton.offsetWidth;
    const buttonHeight = gameButton.offsetHeight;
    
    const maxX = window.innerWidth - buttonWidth - 10;
    const maxY = window.innerHeight - buttonHeight - 10;
    
    const randomX = Math.max(10, Math.random() * maxX);
    const randomY = Math.max(60, Math.random() * maxY);
    
    return { x: randomX, y: randomY };
}

function moveButton() {
    wasClicked = false;
    
    const position = getRandomPosition();
    gameButton.style.left = position.x + 'px';
    gameButton.style.top = position.y + 'px';
}

function playBoingSound() {
    boingSound.currentTime = 0;
    boingSound.play().catch(error => console.log('Sound playback failed:', error));
}

function handleButtonClick(event) {
    event.stopPropagation();
    wasClicked = true;
    score++;
    scoreDisplay.textContent = score;
    playBoingSound();
    
    // Move button immediately on click
    moveButton();
    
    // Reset the interval timer
    clearInterval(moveInterval);
    startMovingButton();
}

function handleBackgroundClick(event) {
    // Only count if clicking on background, not on the button
    if (event.target === document.body) {
        score = Math.max(0, score - 5);
        scoreDisplay.textContent = score;
    }
}

function startMovingButton() {
    moveButton();
    moveInterval = setInterval(moveButton, 1000);
}

gameButton.addEventListener('click', handleButtonClick);
document.body.addEventListener('click', handleBackgroundClick);

// Start the game
startMovingButton();

// Handle window resize to keep button in bounds
window.addEventListener('resize', () => {
    moveButton();
});
