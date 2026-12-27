import { askUser, getRandomInt } from "../index.js";
import { askUserName } from "../cli.js";

const REPEAT_COUNT = 3; //количество вопросов в игре

const isEvenRandomInteger = (integer) => (integer % 2 === 0 ? "yes" : "no");
const isRightAnswer = (integer, userAnswer) => isEvenRandomInteger(integer) === userAnswer;

const isEven = () => {
  console.log("Welcome to the Brain Games!");

  const userName = askUserName();

  console.log('Answer "yes" if the number is even, otherwise answer "no".');

  for (let i = 0; i < REPEAT_COUNT; i += 1) {
    const randomInteger = getRandomInt(1, 100);
    console.log(`Question: ${randomInteger}`);
    const userAnswer = askUser();

    if (isRightAnswer(randomInteger, userAnswer)) {
      console.log("Correct!");
    } else {
      console.log(
        `'${userAnswer}' is the wrong answer ;(. The correct answer was '${isEvenRandomInteger(randomInteger)}'.`,
      );
      console.log(`Let's try again, ${userName}!`);
      return;
    }
  }

  console.log(`Congratulations, ${userName}!`);
};

export { isEven };
