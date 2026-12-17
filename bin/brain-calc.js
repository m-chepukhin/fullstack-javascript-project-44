#!/usr/bin/env node
import { askUserName } from "../src/sli.js";
import readline from "readline-sync";

console.log("Welcome to the Brain Games!");

const userName = askUserName("May I have your name? ");

console.log('What is the result of the expression?');

const getRandomInt = (max = 99) => {
  return Math.floor(Math.random() * max);
};

const askUser = () => {
  const answer = readline.question("Your answer: ");
  return answer;
};

const isSumCorrect = (userAnswer, firstRandomInteger, secondRandomInteger) => Number(userAnswer) === (firstRandomInteger + secondRandomInteger);
// const isSubstractionCorrect = (userAnswer) => userAnswer === firstRandomInteger - secondRandomInteger;
// const isMultiplicationCorrect = (userAnswer) => userAnswer === firstRandomInteger * secondRandomInteger;

const calculateSum = () => {
  const REPEAT_COUNT = 3;
  let userAnswer = "";
  let firstRandomInteger = getRandomInt(99);
  let secondRandomInteger = getRandomInt(99);

  const correctSum = (firstRandomInteger, secondRandomInteger) => {
    return firstRandomInteger + secondRandomInteger; 
  };

  
  for (let i = 0; i < REPEAT_COUNT; i += 1) {
    console.log(`Question: ${firstRandomInteger} + ${secondRandomInteger}`);
    userAnswer = askUser();

    if (isSumCorrect(userAnswer, firstRandomInteger, secondRandomInteger)) {
      console.log("Correct!");
      firstRandomInteger = getRandomInt(99);
      secondRandomInteger = getRandomInt(99);
    } else {
      console.log(`'${userAnswer}' is the wrong answer ;(. The correct answer was '${correctSum(firstRandomInteger, secondRandomInteger)}'.`);
      console.log(`Let's try again, ${userName}!`)
      return
    }
  }

  console.log(`Congratulations, ${userName}!`);
};

calculateSum();