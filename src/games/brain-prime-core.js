import { getRandomInt, greetingUserName, errorReport, congrats, questionAndAnswer, correctReport } from "../index.js";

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

const isPrimeNumber = () => {
  const randomNumber = getRandomInt(1, 100);

  const userAnswer = questionAndAnswer(randomNumber)

  if (checkPrimeNumber(randomNumber) === userAnswer) {
    correctReport();
    return true;
  } else {
    return console.log(
      `'${userAnswer}' is the wrong answer ;(. The correct answer was '${checkPrimeNumber(randomNumber)}'.`,
    );
  }
};

const brainPrime = () => {
  const userName = greetingUserName(
    undefined,
    'Answer "yes" if given number is prime. Otherwise answer "no".',
  );

  if (!isPrimeNumber()) return errorReport(userName);
  if (!isPrimeNumber()) return errorReport(userName);
  if (!isPrimeNumber()) return errorReport(userName);
  congrats(userName);
};

export { brainPrime };
