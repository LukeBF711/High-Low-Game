// 🎯 High-Low Number Guessing Game Starter
// You will use prompt(), alert(), and confirm() to make an interactive guessing game!

function playHighLowGame() {
  // Welcome message
  console.log("🎮 Welcome to the High-Low Number Guessing Game!");
  window.alert("🎮 Welcome to the High-Low Number Guessing Game!");
  
  console.log("I'm thinking of a number between 1 and 100...");
  window.alert("I'm thinking of a number between 1 and 100...");

  // TODO: Create a random number between 1 and 100 and store it in a variable called targetNumber
  const targetNumber = Math.floor(Math.random() * 100) + 1;
  console.log(targetNumber);

  // TODO: Create a variable to track how many guesses the player has made
  let guessCount = 0;

  // Create a variable to store the player's current guess
  let currentGuess = null;
  let numberVal = null;

  // TODO: Create a loop that keeps asking the player for a guess until they guess correctly
  // Use window.prompt() to ask for a number
  while(numberVal !== targetNumber){
    currentGuess = prompt("Type a number between 1 and 100")
    numberVal = parseInt(currentGuess, 10);
    console.log(numberVal);
    
    if(isNaN(numberVal)){
      console.log("You must enter a valid number between 1 and 100");
      window.alert("You must enter a valid number between 1 and 100");
      break;
    }

    else if(numberVal < targetNumber){
      console.log("Too low. Go higher");
      window.alert("Too low. Go higher");
      guessCount++
      console.log(`No. of guesses: ${guessCount}`)
    }

    else if(numberVal > targetNumber){
      console.log("Too high. Go lower");
      window.alert("Too high. Go lower");
      guessCount++
      console.log(`No. of guesses: ${guessCount}`)
    }

  }
  
  if(numberVal === targetNumber){
    console.log("Congrats, YOU WIN!.");
    guessCount++
    window.alert(`Congrats, YOU WIN!. It only took you ${guessCount} attempts.`);
    
  }
  
  window.alert(`
    Total Guesses: ${guessCount}
    Correct Number: ${targetNumber}`);

  // console.log(typeof(numberVal));
  // console.log(numberVal !== targetNumber);

  // Inside your loop:
  // 1️⃣ Convert the input to a number using parseInt() - DONE
  // 2️⃣ Check if the guess is too high, too low, or correct - DONE
  // 3️⃣ Use window.alert() to tell the player the result - DONE
  // 4️⃣ Count the number of attempts - DONE
  

  // TODO: When the player guesses correctly:
  // - Alert them that they won and show how many attempts it took - DONE
  // - Ask if they want to play again using window.confirm()
  // - If yes, call playHighLowGame() again
  // - If no, show a “Thanks for playing” message
}

// 🚀 Call the function to start the game
playHighLowGame();
