import { askUser, askUserName, getRandomInt } from "../index.js";

const isSumCorrect = (userAnswer, firstRandomInteger, secondRandomInteger) =>
  Number(userAnswer) === firstRandomInteger + secondRandomInteger;

const isSubstractionCorrect = (userAnswer, firstRandomInteger, secondRandomInteger) =>
  Number(userAnswer) === firstRandomInteger - secondRandomInteger;

const isMultiplicationCorrect = (userAnswer, firstRandomInteger, secondRandomInteger) =>
  Number(userAnswer) === firstRandomInteger * secondRandomInteger;

const calculateSum = () => {
  let userAnswer = "";
  let firstRandomInteger = getRandomInt(99);
  let secondRandomInteger = getRandomInt(99);
  let sumResult = "";

  const correctSum = (firstRandomInteger, secondRandomInteger) => {
    return firstRandomInteger + secondRandomInteger;
  };

  console.log(`Question: ${firstRandomInteger} + ${secondRandomInteger}`);
  userAnswer = askUser();

  if (isSumCorrect(userAnswer, firstRandomInteger, secondRandomInteger)) {
    console.log("Correct!");
    return true;
  } else {
    return console.log(`'${userAnswer}' is the wrong answer ;(. The correct answer was '${correctSum(firstRandomInteger, secondRandomInteger)}'.`);
  }
};

const calculateSubstraction = () => {
  let userAnswer = "";
  let firstRandomInteger = getRandomInt(99);
  let secondRandomInteger = getRandomInt(99);
  let substractionResult = "";

  const correctSubstraction = (firstRandomInteger, secondRandomInteger) => {
    return firstRandomInteger - secondRandomInteger;
  };

  console.log(`Question: ${firstRandomInteger} - ${secondRandomInteger}`);
  userAnswer = askUser();

  if (isSubstractionCorrect(userAnswer, firstRandomInteger, secondRandomInteger)) {
    console.log("Correct!");
    return true;
  } else {
    return console.log(`'${userAnswer}' is the wrong answer ;(. The correct answer was '${correctSubstraction(firstRandomInteger, secondRandomInteger)}'.`);
  }
};

const calculateMultiplication = () => {
      let userAnswer = "";
      let firstRandomInteger = getRandomInt(9);
      let secondRandomInteger = getRandomInt(9);

      const correctMultiplication = (firstRandomInteger, secondRandomInteger) => {
        return firstRandomInteger * secondRandomInteger;
      };

      console.log(`Question: ${firstRandomInteger} * ${secondRandomInteger}`);
      userAnswer = askUser();

      if (isMultiplicationCorrect(userAnswer, firstRandomInteger, secondRandomInteger)) {
        console.log("Correct!");
        return true;
      } else {
        return console.log(`'${userAnswer}' is the wrong answer ;(. The correct answer was '${correctMultiplication(firstRandomInteger, secondRandomInteger)}'.`);
      }
    };

const brainCalc = () => {
  console.log("Welcome to the Brain Games!");

  const userName = askUserName();

  console.log("What is the result of the expression?");

  if (!calculateSum())
    return console.log(`Let's try again, ${userName}!`);
  if (!calculateSubstraction()) return console.log(
      `'${userAnswer}' is the wrong answer ;(. The correct answer was '${correctSubstraction(firstRandomInteger, secondRandomInteger)}'.\nLet's try again, ${userName}!`,
    );
  if (!calculateMultiplication()) return console.log(
      `'${userAnswer}' is the wrong answer ;(. The correct answer was '${correctMultiplication(firstRandomInteger, secondRandomInteger)}'.\nLet's try again, ${userName}!`,
    );
  
  console.log(`Congratulations, ${userName}!`);
};

export { brainCalc };
