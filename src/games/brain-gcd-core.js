import { getRandomInt } from "../index.js";

const GCD_GAME_DESCRIPTION = "Find the greatest common divisor of given numbers.";
const GCDGameCore = () => {
  const firstRandomInteger = getRandomInt(1, 100);
  const secondRandomInteger = getRandomInt(1, 100);

  const rightAnswer = (firstRandomInteger, secondRandomInteger) => {
    let firstInteger = firstRandomInteger;
    let secondInteger = secondRandomInteger;
    while (secondInteger !== 0) {
      let temp = secondInteger;
      secondInteger = firstInteger % secondInteger;
      firstInteger = temp;
    }
    return firstInteger;
  };
  const finalQuestion = [firstRandomInteger, secondRandomInteger];
  return [finalQuestion.join(" "), String(rightAnswer(firstRandomInteger, secondRandomInteger))];
};

export { GCD_GAME_DESCRIPTION, GCDGameCore };
