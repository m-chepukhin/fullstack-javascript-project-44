import readline from "readline-sync";

const getRandomInt = (min = 0, max = 100) => {
  let rand = min + Math.random() * (max + 1 - min);
  return Math.floor(rand);
};

const askUser = () => {
  const answer = readline.question("Your answer: ");
  return answer;
};

const gameSource = (descriptionOfTheGame, gameCore) => {
  console.log("Welcome to the Brain Games!");
  const userName = readline.question("May I have your name? ");
  console.log(`Hello, ${userName}!`);
  console.log(descriptionOfTheGame);
  const REPEAT_COUNT = 3;

  for (let i = 0; i < REPEAT_COUNT; i += 1) {
    const pair = gameCore();
    const question = pair[0];
    const rightAnswer = pair[1];
    console.log(`Question: ${question}`);
    const userAnswer = askUser();
    if (userAnswer === rightAnswer) {
      console.log("Correct!");
    } else {
      console.log(
        `'${userAnswer}' is the wrong answer ;(. The correct answer was '${rightAnswer}'.\nLet's try again, ${userName}!`,
      );
      return;
    }
  }
  console.log(`Congratulations, ${userName}!`);
};

export { gameSource, getRandomInt };
