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
  const finalQuestion = [firstRandomInteger, secondRandomInteger];
  return [finalQuestion.join(" "), String(rightAnswer(firstRandomInteger, secondRandomInteger))];
};
const CALC_GAME_DESCRIPTION = "What is the result of the expression?";
const calcGameCore = () => {
  const firstRandomInteger = getRandomInt(1, 100);
  const secondRandomInteger = getRandomInt(1, 100);
  const operators = ["+", "-", "*"];
  const operator = operators[getRandomInt(0, operators.length - 1)];
  const rightAnswer = (firstRandomInteger, secondRandomInteger, operator) => {
    let result = 0;
    switch (operator) {
      case "+":
        result = firstRandomInteger + secondRandomInteger;
        break;
      case "-":
        result = firstRandomInteger - secondRandomInteger;
        break;
      case "*":
        result = firstRandomInteger * secondRandomInteger;
        break;
      default:
        throw new Error("Неверный знак");
    }
    return result;
  };
  const finalQuestion = [firstRandomInteger, operator, secondRandomInteger];

  return [
    finalQuestion.join(" "),
    String(rightAnswer(firstRandomInteger, secondRandomInteger, operator)),
  ];
};

const PROGRESSION_GAME_DESCRIPTION = "What number is missing in the progression?";
const progressionGameCore = () => {
  const currentElementOfProgression = (start, index, step) => start + index * step;

  const makeProgression = () => {
    let REPEAT_COUNT_PROGRESSION = getRandomInt(5, 9);
    const firstIntegerOfProgression = getRandomInt(1, 100);
    const stepOfProgression = getRandomInt(1, 20);
    let index = 0;
    const resultProgression = [];
    resultProgression.push(
      `${currentElementOfProgression(firstIntegerOfProgression, index, stepOfProgression)}`,
    );

    for (index = 1; index <= REPEAT_COUNT_PROGRESSION; index += 1) {
      resultProgression.push(
        `${currentElementOfProgression(firstIntegerOfProgression, index, stepOfProgression)}`,
      );
    }
    return resultProgression;
  };

  const hideNumberInProgression = () => {
    const progression = makeProgression();
    const randomIndex = getRandomInt(0, progression.length - 1);
    const hiddenInteger = progression[randomIndex];
    progression[randomIndex] = "..";
    return [progression, hiddenInteger];
  };
  const finalProgression = hideNumberInProgression();
  const question = finalProgression[0];
  const rightAnswer = finalProgression[1];

  return [question.join(" "), rightAnswer];
};

const PRIME_GAME_DESCRIPTION = 'Answer "yes" if given number is prime. Otherwise answer "no"';
const primeGameCore = () => {
  const randomNumber = getRandomInt(1, 100);

  const isEven = (integer) => integer % 2 === 0;

  const divideByThree = 3; //для проверки условия деления нечетных чисел от 3 до корня из предлагаемого числа

  const checkForDivideThree = (integer) => {
    for (let i = divideByThree; i <= Math.floor(Math.sqrt(integer)); i += 1) {
      if (integer % i === 0) {
        return false;
      }
    }
    return true;
  };

  const checkPrimeNumber = (integer) => {
    if (integer < 2) {
      return "no";
    } else if (integer === 2) {
      return "yes";
    } else if (isEven(integer)) {
      return "no";
    } else if (checkForDivideThree(integer)) {
      return "yes";
    } else {
      return "no";
    }
  };

  const rightAnswer = checkPrimeNumber(randomNumber);
  return [randomNumber, rightAnswer];
};

// template(IS_EVEN_GAME_DESCRIPTION, evenGameCore);
// template(GCD_GAME_DESCRIPTION, GCDGameCore);
// template(CALC_GAME_DESCRIPTION, calcGameCore);
// template(PROGRESSION_GAME_DESCRIPTION, progressionGameCore);
template(PRIME_GAME_DESCRIPTION, primeGameCore);