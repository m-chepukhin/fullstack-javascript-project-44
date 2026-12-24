import readline from "readline-sync";
import { askUserName, askUser, getRandomInt } from "../index.js";

const isSumCorrect = (userAnswer, firstRandomInteger, secondRandomInteger) =>
  Number(userAnswer) === firstRandomInteger + secondRandomInteger;

const isSubstractionCorrect = (userAnswer, firstRandomInteger, secondRandomInteger) =>
  Number(userAnswer) === firstRandomInteger - secondRandomInteger;

const isMultiplicationCorrect = (userAnswer, firstRandomInteger, secondRandomInteger) =>
  Number(userAnswer) === firstRandomInteger * secondRandomInteger;

const calculateSum = (userName) => {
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
    sumResult = "Correct!";
    return sumResult;
  } else {
    console.log(
      `'${userAnswer}' is the wrong answer ;(. The correct answer was '${correctSum(firstRandomInteger, secondRandomInteger)}'.`,
    );
    console.log(`Let's try again, ${userName}!`);
    return;
  }
};

const calculateSubstraction = (userName, sumResult) => {
  if (sumResult === "Correct!") {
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
      substractionResult = "Correct!";
      return substractionResult;
    } else {
      console.log(
        `'${userAnswer}' is the wrong answer ;(. The correct answer was '${correctSubstraction(firstRandomInteger, secondRandomInteger)}'.`,
      );
      console.log(`Let's try again, ${userName}!`);
      return;
    }
  } else {
    return;
  }
};

const calculateMultiplication = (userName, substractionResult) => {
  if (substractionResult === "Correct!") {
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
    } else {
      console.log(
        `'${userAnswer}' is the wrong answer ;(. The correct answer was '${correctMultiplication(firstRandomInteger, secondRandomInteger)}'.`,
      );
      console.log(`Let's try again, ${userName}!`);
      return;
    }
  } else {
    return;
  }
  console.log(`Congratulations, ${userName}!`);
};

export { calculateSum, calculateSubstraction, calculateMultiplication };
