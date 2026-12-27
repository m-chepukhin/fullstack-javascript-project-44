import { askUser, getRandomInt } from "../index.js";
import { askUserName } from "../cli.js";

const currentElementOfProgression = (start, index, step) => start + index * step;

const makeProgression = () => {
  let REPEAT_COUNT_PROGRESSION = getRandomInt(5, 9);
  const firstIntegerOfProgression = getRandomInt(1, 100);
  const stepOfProgression = getRandomInt(1,20);
  let index = 0;
  const resultProgression = [];
  resultProgression.push(
    `${currentElementOfProgression(firstIntegerOfProgression, index, stepOfProgression)}`,
  );

  for (index = 1; index <= REPEAT_COUNT_PROGRESSION; index += 1) {
    resultProgression.push(
      `${currentElementOfProgression(firstIntegerOfProgression, index, stepOfProgression)}`,
    );
  }
  return resultProgression;
};

const addProgression = () => {
  let userAnswer = "";

  const progression = makeProgression();
  const randomIndex = getRandomInt(0, progression.length - 1);
  const hiddenInteger = progression[randomIndex];
  progression[randomIndex] = "..";

  console.log(`Question: ${progression.join(" ")}`);

  userAnswer = askUser();

  if (userAnswer === hiddenInteger.toString()) {
    console.log("Correct!");
    return true;
  } else {
    return console.log(
      `'${userAnswer}' is the wrong answer ;(. The correct answer was '${hiddenInteger.toString()}'.`,
    );
  }
};

const brainProgression = () => {
  console.log("Welcome to the Brain Games!");

  const userName = askUserName();

  console.log("What number is missing in the progression?");

  if (!addProgression()) return console.log(`Let's try again, ${userName}!`);
  if (!addProgression()) return console.log(`Let's try again, ${userName}!`);
  if (!addProgression()) return console.log(`Let's try again, ${userName}!`);

  console.log(`Congratulations, ${userName}!`);
};

export { brainProgression };
