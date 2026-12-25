import { askUser, getRandomInt } from "../index.js";
import { askUserName } from "../cli.js";

const isEven = (integer) => integer % 2 === 0;

const divideByThree = 3; //для проверки условия деления нечетных чисел от 3 до корня из предлагаемого числа

const checkForDivideThree = (integer) => {
  for (let i = divideByThree; i <= Math.round(Math.sqrt(integer)); i += 1) {
    if (integer % i === 0) {
      return false;
    } else {
      return true;
    }
  }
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
    return "yes";
  }
};

const isPrimeNumber = () => {
  const randomNumber = getRandomInt(9);

  console.log(`Question: ${randomNumber}`);

  const userAnswer = askUser();

  if (checkPrimeNumber(randomNumber) === userAnswer) {
    console.log("Correct!");
    return true;
  } else {
    return console.log(
      `'${userAnswer}' is the wrong answer ;(. The correct answer was '${checkPrimeNumber(randomNumber)}'.`,
    );
  }
};

const brainPrime = () => {
  console.log("Welcome to the Brain Games!");

  const userName = askUserName();

  console.log('Answer "yes" if given number is prime. Otherwise answer "no".');

  if (!isPrimeNumber()) return console.log(`Let's try again, ${userName}!`);
  if (!isPrimeNumber()) return console.log(`Let's try again, ${userName}!`);
  if (!isPrimeNumber()) return console.log(`Let's try again, ${userName}!`);
  console.log(`Congratulations, ${userName}!`);
};

export { brainPrime };
