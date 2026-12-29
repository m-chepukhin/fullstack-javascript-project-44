import { askUser, getRandomInt } from "./index.js";
import readline from "readline-sync";

const template = (descriptionOfTheGame, gameCore) => {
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

const IS_EVEN_GAME_DESCRIPTION = 'Answer "yes" if the number is even, otherwise answer "no".';
const evenGameCore = () => {
  const randomInteger = getRandomInt(1, 100);
  const rightAnswer = randomInteger % 2 === 0 ? "yes" : "no";
  return [randomInteger, rightAnswer];
};

const GCD_GAME_DESCRIPTION = "Find the greatest common divisor of given numbers.";
const GCDGameCore = () => {
  const firstRandomInteger = getRandomInt(1, 100);
  const secondRandomInteger = getRandomInt(1, 100);
  

  const rightAnswer = (firstRandomInteger, secondRandomInteger) => {
    let firstInteger = firstRandomInteger;
    let secondInteger = secondRandomInteger;
    while (secondInteger !== 0) {
      let temp = secondInteger;
      secondInteger = firstInteger % secondInteger;
      firstInteger = temp;
    }
    return firstInteger;
  };
  return [[firstRandomInteger, secondRandomInteger], String(rightAnswer(firstRandomInteger, secondRandomInteger))];
};
const CALC_GAME_DESCRIPTION = "What is the result of the expression?";
const calcGameCore = () => {
  const firstRandomInteger = getRandomInt(1, 100);
  const secondRandomInteger = getRandomInt(1, 100);
  const operators = ['+', '-', '*']; 
  const operator = operators[getRandomInt(0, 2)]
  const rightAnswer = (firstRandomInteger, secondRandomInteger, operator) => {
    let result = 0;
    switch (operator) {
      case '+':
        result = firstRandomInteger + secondRandomInteger;
        break;
      case '-':
        result = firstRandomInteger - secondRandomInteger;
        break;
      case '*':
        result = firstRandomInteger * secondRandomInteger;
        break;
      default:
        console.log('Неверный знак');
    };
    return result;
  };
  const finalQuestion = [firstRandomInteger, operator, secondRandomInteger];

return [finalQuestion.join(' '), String(rightAnswer(firstRandomInteger, secondRandomInteger, operator))];
};

// template(IS_EVEN_GAME_DESCRIPTION, evenGameCore);
// template(GCD_GAME_DESCRIPTION, GCDGameCore);
template(CALC_GAME_DESCRIPTION, calcGameCore);