import {
  getRandomInt,
  greetingUserName,
  errorReport,
  congrats,
  questionAndAnswer,
  correctReport,
} from "../index.js";

const REPEAT_COUNT = 3; //количество вопросов в игре

const isEvenRandomInteger = (integer) => (integer % 2 === 0 ? "yes" : "no");
const isRightAnswer = (integer, userAnswer) => isEvenRandomInteger(integer) === userAnswer;

const makeEvenRound = () => {
  const randomInteger = getRandomInt(1, 100);
  const rightAnswer = isEvenRandomInteger(randomInteger);
  return [randomInteger, rightAnswer];
};

const isEven = () => {
  const userName = greetingUserName(
    undefined,
    'Answer "yes" if the number is even, otherwise answer "no".',
  );

  for (let i = 0; i < REPEAT_COUNT; i += 1) {
    const randomInteger = getRandomInt(1, 100);

    const userAnswer = questionAndAnswer(randomInteger);

    if (isRightAnswer(randomInteger, userAnswer)) {
      correctReport();
    } else {
      console.log(
        `'${userAnswer}' is the wrong answer ;(. The correct answer was '${isEvenRandomInteger(randomInteger)}'.`,
      );
      return errorReport(userName);
    }
  }

  congrats(userName);
};

export { isEven };
console.log(makeEvenRound());
