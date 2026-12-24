import { askUser, getRandomInt } from "../index.js";
import { askUserName } from "../cli.js";

const isGCDCorrect = (userAnswer, firstRandomInteger, secondRandomInteger) =>
  Number(userAnswer) === gcd(firstRandomInteger, secondRandomInteger);

let userAnswer = "";
let firstRandomInteger = getRandomInt(99);
let secondRandomInteger = getRandomInt(99);
let REPEAT_COUNT = 3;

const gcd = (firstRandomInteger, secondRandomInteger) => {
  let firstInteger = Math.abs(firstRandomInteger);
  let secondInteger = Math.abs(secondRandomInteger);
  while (secondInteger !== 0) {
    let temp = secondInteger;
    secondInteger = firstInteger % secondInteger;
    firstInteger = temp;
  }
  return firstInteger;
};

const calculateGCD = () => {
    
  console.log("Welcome to the Brain Games!");

  const userName = askUserName();

  console.log("Find the greatest common divisor of given numbers.");

  userAnswer = "";
  firstRandomInteger = getRandomInt(9);
  secondRandomInteger = getRandomInt(9);

  const correctGCD = (firstRandomInteger, secondRandomInteger) =>
    gcd(firstRandomInteger, secondRandomInteger);

  REPEAT_COUNT = 3;

  for (let i = 0; i < REPEAT_COUNT; i += 1) {
    console.log(`Question: ${firstRandomInteger} ${secondRandomInteger}`);
    userAnswer = askUser();
    gcd(firstRandomInteger, secondRandomInteger);

    if (isGCDCorrect(userAnswer, firstRandomInteger, secondRandomInteger)) {
      console.log("Correct!");
      firstRandomInteger = getRandomInt(9);
      secondRandomInteger = getRandomInt(9);
      correctGCD(firstRandomInteger, secondRandomInteger);
    } else {
      console.log(
        `'${userAnswer}' is the wrong answer ;(. The correct answer was '${correctGCD(firstRandomInteger, secondRandomInteger)}'.`,
      );
      console.log(`Let's try again, ${userName}!`);
      return;
    }
  }
  console.log(`Congratulations, ${userName}!`);
};

export { calculateGCD };
