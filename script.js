//Generate a random number between 1-100

//Global varaible 

let randomNumber = Math.floor(Math.random() * 100 ) +1
console.log(randomNumber);
let attempts = 0;

//function to check user's guesses
function checkGuess(){
    const guessInput = document.getElementById('guess');
    const feedback = document.getElementById('feedback')
    const userGuess = parseInt(guessInput.value);
    // console.log(userGuess);

    if(!userGuess || userGuess < 1 || userGuess > 100 )
    {
        feedback.textContent = "Please enter a valid number between 1-100";
        feedback.style.color='red';
        return;
    }

    attempts++;
    if(userGuess === randomNumber){
        feedback.textContent = `Congratulations! You have guess the number in ${attempts} attempts.`;
        feedback.style.color='green';
    }
    else if(userGuess > randomNumber)
    {
        feedback.textContent = `Too high! Try again!`;
        feedback.style.color='red';
    }
    else
    {
      feedback.textContent = `Too low! Try again!`;
        feedback.style.color='red';  
    }
}

//Function resetGame()

function resetGame()
{
    randomNumber = Math.floor(Math.random() * 100) +1;
    attempts = 0;
    document.getElementById('guess').value = '';
    document.getElementById('feedback').textContent = '';
}