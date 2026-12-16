#!/usr/bin/env node
import { askUserName } from "../src/sli.js";
import readline from "readline-sync";

console.log("Welcome to the Brain Games!");

const userName = askUserName("May I have your name? ");

console.log('Answer "yes" if the number is even, otherwise answer "no".');

const getRandomInt = (max = 99) => {
  return Math.floor(Math.random() * max);
};

const isEvenRandomInteger = (integer) => integer % 2 === 0;

const askUser = () => {
  const answer = readline.question("Your answer: ");
  return answer;
};

const isEvenUserAnswer = (userAnswer) => userAnswer === "yes";
const reverseUserAnswer = (userAnswer) => (userAnswer === "yes" ? "no" : "yes"); 

const isEven = () => {
  const REPEAT_COUNT = 3;
  let userAnswer = "";
  let randomInteger = getRandomInt(99);
  
  for (let i = 0; i < REPEAT_COUNT; i += 1) {
    console.log(`Question: ${randomInteger}`);
    userAnswer = askUser();

    const isEvenQuestion = isEvenRandomInteger(randomInteger);
    const isEvenAnswer = isEvenUserAnswer(userAnswer);

    if (isEvenQuestion === isEvenAnswer) {
      console.log("Correct!");
      randomInteger = getRandomInt(99);
    } else {
      console.log(`'${userAnswer}' is the wrong answer ;(. The correct answer was '${reverseUserAnswer(userAnswer)}'.`);
      console.log(`Let's try again, ${userName}!`)
      return
    }
  }

  // for (let i = 1; i < 4; i += 1) {
  //   if (isEvenRandomInteger(randomInteger) === true && userAnswer === "yes") {
  //     console.log("Correct!");
  //     randomInteger = getRandomInt(99);
  //     console.log(`Question: ${randomInteger}`);
  //     askUser();
  //   } else if (isEvenRandomInteger(randomInteger) === false && userAnswer === "no") {
  //     console.log("Correct!");
  //     randomInteger = getRandomInt(99);
  //     console.log(`Question: ${randomInteger}`);
  //     askUser();
  //   } else {
  //     let reverseUserAnswer = (userAnswer) => (userAnswer === "yes" ? "no" : "yes");
  //     return `'${userAnswer}' is the wrong answer ;(. The correct answer was '${reverseUserAnswer}'.\nLet's try again, ${userName}`;
  //   }
  // }

  console.log(`Congratulations, ${userName}!`);
};

isEven();
