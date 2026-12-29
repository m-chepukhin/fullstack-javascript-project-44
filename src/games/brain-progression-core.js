import { getRandomInt } from "../index.js";

const PROGRESSION_GAME_DESCRIPTION = "What number is missing in the progression?";

const progressionGameCore = () => {
  const currentElementOfProgression = (start, index, step) => start + index * step;

  const makeProgression = () => {
    let REPEAT_COUNT_PROGRESSION = getRandomInt(5, 9);
    const firstIntegerOfProgression = getRandomInt(1, 100);
    const stepOfProgression = getRandomInt(1, 20);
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

  const hideNumberInProgression = () => {
    const progression = makeProgression();
    const randomIndex = getRandomInt(0, progression.length - 1);
    const hiddenInteger = progression[randomIndex];
    progression[randomIndex] = "..";
    return [progression, hiddenInteger];
  };
  const finalProgression = hideNumberInProgression();
  const question = finalProgression[0];
  const rightAnswer = finalProgression[1];

  return [question.join(" "), rightAnswer];
};

export { PROGRESSION_GAME_DESCRIPTION, progressionGameCore };
