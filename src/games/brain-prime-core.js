import { getRandomInt } from "../index.js";

const PRIME_GAME_DESCRIPTION = 'Answer "yes" if given number is prime. Otherwise answer "no".';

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

export { PRIME_GAME_DESCRIPTION, primeGameCore };
