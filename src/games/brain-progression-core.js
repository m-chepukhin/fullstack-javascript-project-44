import { askUser, getRandomInt, getRandomArbitrary } from "../index.js";
import { askUserName } from "../cli.js";

const currentElementOfProgression = (start, index, step) => start + index * step;

const makeProgression = () => {
  let REPEAT_COUNT_PROGRESSION = getRandomArbitrary(5, 10);
  const firstIntegerOfProgression = getRandomInt(9);
  const stepOfProgression = getRandomInt(20);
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
  const randomIndex = getRandomArbitrary(0, progression.length);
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
