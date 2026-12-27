import { askUser, getRandomInt, greetingUserName, errorReport } from "../index.js";

const REPEAT_COUNT = 3; //количество вопросов в игре

const isEvenRandomInteger = (integer) => (integer % 2 === 0 ? "yes" : "no");
const isRightAnswer = (integer, userAnswer) => isEvenRandomInteger(integer) === userAnswer;

const isEven = () => {
  const userName = greetingUserName(
    undefined,
    'Answer "yes" if the number is even, otherwise answer "no".',
  );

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
      return errorReport(userName);
    }
  }

  console.log(`Congratulations, ${userName}!`);
};

export { isEven };
