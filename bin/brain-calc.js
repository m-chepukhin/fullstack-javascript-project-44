#!/usr/bin/env node
import { askUserName } from "../src/sli.js";
import readline from "readline-sync";

console.log("Welcome to the Brain Games!");

const userName = askUserName("May I have your name? ");

console.log("What is the result of the expression?");

const getRandomInt = (max = 99) => {
  return Math.floor(Math.random() * max);
};

const askUser = () => {
  const answer = readline.question("Your answer: ");
  return answer;
};

const isSumCorrect = (userAnswer, firstRandomInteger, secondRandomInteger) =>
  Number(userAnswer) === firstRandomInteger + secondRandomInteger; // была ошибка, не привел ответ пользователя к числу

const isSubstractionCorrect = (userAnswer, firstRandomInteger, secondRandomInteger) =>
  Number(userAnswer) === firstRandomInteger - secondRandomInteger;

const isMultiplicationCorrect = (userAnswer, firstRandomInteger, secondRandomInteger) =>
  Number(userAnswer) === firstRandomInteger * secondRandomInteger;

let userAnswer = "";
let firstRandomInteger = getRandomInt(99);
let secondRandomInteger = getRandomInt(99);

const calculateSum = () => {
  userAnswer = "";
  firstRandomInteger = getRandomInt(99);
  secondRandomInteger = getRandomInt(99);

  const correctSum = (firstRandomInteger, secondRandomInteger) => {
    return firstRandomInteger + secondRandomInteger;
  };

  console.log(`Question: ${firstRandomInteger} + ${secondRandomInteger}`);
  userAnswer = askUser();

  if (isSumCorrect(userAnswer, firstRandomInteger, secondRandomInteger)) {
    console.log("Correct!");
    return isSumCorrect(userAnswer, firstRandomInteger, secondRandomInteger);
  } else {
    console.log(
      `'${userAnswer}' is the wrong answer ;(. The correct answer was '${correctSum(firstRandomInteger, secondRandomInteger)}'.`,
    );
    console.log(`Let's try again, ${userName}!`);
    return `Let's try again, ${userName}!`;
  }
};

const calculateSubstraction = () => {
  userAnswer = "";
  firstRandomInteger = getRandomInt(99);
  secondRandomInteger = getRandomInt(99);

  const correctSubstraction = (firstRandomInteger, secondRandomInteger) => {
    return firstRandomInteger - secondRandomInteger;
  };

  console.log(`Question: ${firstRandomInteger} - ${secondRandomInteger}`);
  userAnswer = askUser();

  if (isSubstractionCorrect(userAnswer, firstRandomInteger, secondRandomInteger)) {
    console.log("Correct!");
    return isSubstractionCorrect(userAnswer, firstRandomInteger, secondRandomInteger);
  } else {
    console.log(
      `'${userAnswer}' is the wrong answer ;(. The correct answer was '${correctSubstraction(firstRandomInteger, secondRandomInteger)}'.`,
    );
    console.log(`Let's try again, ${userName}!`);
    return `Let's try again, ${userName}!`;
  }
};

const calculateMultiplication = () => {
  userAnswer = "";
  firstRandomInteger = getRandomInt(99);
  secondRandomInteger = getRandomInt(99);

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
    return `Let's try again, ${userName}!`;
  }
  console.log(`Congratulations, ${userName}!`);
};

const sumResult = calculateSum() === `Let's try again, ${userName}!` ? '' : calculateSubstraction();
const substractionResult = isSubstractionCorrect(userAnswer, firstRandomInteger, secondRandomInteger) ? calculateMultiplication() : '';
