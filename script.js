'use strict'

// Constants
const RANGE = 20;
const DEBUG = false;

// Elements to variables
const score = document.querySelector('.score');
const highscore = document.querySelector('.highscore');
const guess = document.querySelector('.sun-number');
const message = document.querySelector('.message');
const form = document.querySelector('#guess');
const gameForm = document.querySelector('.game__form')
const playAgain = document.querySelector('.restart')


// Conditional
document.querySelector('.subtitle').textContent = `choose a number
between 0 and ${RANGE}`;

// Functions
const randomFunc = function () {
    return Math.trunc(Math.random() * RANGE + 1);
} 

const toggleForm = function () {
    gameForm.classList.toggle('hidden');
    playAgain.classList.toggle('hidden');
    
};

const setup = function () {
    scoreCount = RANGE;
    score.textContent = scoreCount
    message.textContent = 'Try to guess';
    return randomFunc();
}

// Setup
let scoreCount = RANGE
let random = setup();
if (DEBUG) {console.log(random);};

// Event Listener
document.querySelector('.restart').addEventListener(
    'click', function () {
        random = setup()
        toggleForm();
        if (DEBUG) {console.log(random);};
    }
)

document.querySelector('.game__form').addEventListener(
    'submit', function (e) {
        // no reload on button action
        e.preventDefault();
        
        // retrieve the form number
        const number = form.value;

        if (number > RANGE) {
            message.textContent = `The range limit is ${RANGE}`
        } else if (number == random) {
            message.textContent = 'You guessed it!!!!';
            guess.textContent = random;
            toggleForm()

            if (DEBUG) {
                console.log(score.textContent)
                console.log(highscore.textContent)
            }

            if (Number(score.textContent) > Number(highscore.textContent)) {
                highscore.textContent = score.textContent;
            };
        } else if (number < random) {
            message.textContent = 'Too low!!';
            scoreCount--;
            score.textContent = scoreCount;
        } else if (number > random) {
            message.textContent = 'Too high!!';
            scoreCount--
            score.textContent = scoreCount;
        }

        if (scoreCount === 0) {
            // if game over
            message.textContent = 'Game Over!'
            toggleForm();

        };
        
        if (DEBUG) {console.log(`Score: ${scoreCount}`)}
    }
)

