#!/usr/bin/env node
import askUserName from "../src/sli.js";

console.log("Welcome to the Brain Games!");

askUserName("May I have your name? ");

console.log('Answer "yes" if the number is even, otherwise answer "no".');

const getRandomInt = (max = 99) => {
  return Math.floor(Math.random() * max);
};

const isEven = () => {
  let randomInteger = getRandomInt(99);
  console.log(`Question: ${randomInteger}`);

  let isEven = (randomInteger) => (randomInteger % 2 ? true : false);

  let userAnswer = () => {
    readline.question("Your answer: ");
  };

  for (let i = 1; i < 4; i++) {
    if (isEven(randomInteger) === true && userAnswer === "yes") {
      console.log("Correct!");
      randomInteger = getRandomInt(99);
      console.log(`Question: ${randomInteger}`);
    } else if (isEven(randomInteger) === false && userAnswer === "no") {
    } else {
      let reverseUserAnswer = (userAnswer) => (userAnswer === "yes" ? "no" : "yes");
      return `'${userAnswer}' is the wrong answer ;(. The correct answer was '${reverseUserAnswer}'.\nLet's try again, ${askName}`;
    }

    return `Congratulations, ${askName}!`;
  }
};
