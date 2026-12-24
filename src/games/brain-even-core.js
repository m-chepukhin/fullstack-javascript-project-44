import { askUser, getRandomInt } from "../index.js";
import { askUserName } from "../cli.js";

const isEvenRandomInteger = (integer) => integer % 2 === 0;

const isEvenUserAnswer = (userAnswer) => userAnswer === "yes";
const reverseUserAnswer = (userAnswer) => (userAnswer === "yes" ? "no" : "yes"); 

const isEven = () => {
  const REPEAT_COUNT = 3;
  let userAnswer = "";
  let randomInteger = getRandomInt(99);

  console.log("Welcome to the Brain Games!");

  const userName = askUserName();

  console.log('Answer "yes" if the number is even, otherwise answer "no".');
  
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

  console.log(`Congratulations, ${userName}!`);
};

export { isEven }; 