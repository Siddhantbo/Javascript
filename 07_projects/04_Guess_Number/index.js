let randomNumber = parseInt(Math.random()*100+1)
//console.log(randomNumber)

const submit= document.querySelector('#subt');
const UserInput = document.querySelector('#guessField');
const guessSlot =document.querySelector('.guesses');
const remaining = document.querySelector('.lastResult');
const loworHi = document.querySelector('.lowOrHi');
const startOver = document.querySelector('.resultParas');

const p =document.createElement('p');

let prevGuess =[]
let numGuess = 1

let playGame= true;
if(playGame)
{
    submit.addEventListener('click', function(e)
{
   e.preventDefault()
   const guess=parseInt(UserInput.value)
   console.log(guess);
   validateGuess(guess);
})
}
function validateGuess(guess)
{
    //ye only check karega ke jo user input diya he vo 1 to 100 he ke nhi
    if(isNaN(guess))
    {
        alert('please enter a valid number')
    } else if(guess<1)
    {
        alert('please enter a valid number')
    }
    else if(guess>100)
    {
        alert('please enter a valid number')
    }
    else{
        prevGuess.push(guess)
        if(numGuess === 11)
        {
            displayGuess(guess)
            displayMessage(`Game Over. Random Number was ${randomNumber}`)
            endGame()
        }
        else{
            displayGuess(guess)
            checkGuess(guess)
        }
    }
}

function checkGuess(guess)
{
 //ye check karega ke value value randomnumber ke equal he ke nhi chech karenge 
  if(guess === randomNumber)
  {
    displayMessage(`You guessed it right`)
    endGame()
  }
  else if(guess<randomNumber)
  {
    displayMessage(`Number is TOO low`)
  }
   else if(guess>randomNumber)
  {
    displayMessage(`Number is TOO high`)
  }
}
function displayGuess(guess)
{
   //ye kya karega user input ko clean karega and values update karega previous guesses ke and guesses remaining
   UserInput.value = ''
   guessSlot.innerHTML +=`${guess},`
   numGuess++;
   remaining.innerHTML =`${11-numGuess}`
}
function displayMessage(message)
{
    loworHi.innerHTML =`<h2>${message}</h2>`;
}
function endGame()
{
     UserInput.value = ''
     UserInput.setAttribute('disabled', '')
     p.classList.add('button') 
     p.innerHTML = `<h2 id="newGame">Start New Game</h2>`;
     startOver.appendChild(p)
     playGame=false
     newGame()
}
function newGame()
{
   const newGameButton = document.querySelector('#newGame')
   newGameButton.addEventListener('click',function(e)
{
    randomNumber = parseInt(Math.random()*100+1)
    prevGuess =[]
    numGuess = 1
    guessSlot.innerHTML = ''
    remaining.innerHTML = `${11-numGuess}`;
    UserInput.removeAttribute('disabled')
    startOver.removeChild(p)
    playGame =true; 
})
}

