import { getRandomInt } from "../index.js";

const IS_EVEN_GAME_DESCRIPTION = 'Answer "yes" if the number is even, otherwise answer "no".';
const evenGameCore = () => {
  const randomInteger = getRandomInt(1, 100);
  const rightAnswer = randomInteger % 2 === 0 ? "yes" : "no";
  return [randomInteger, rightAnswer];
};

export { IS_EVEN_GAME_DESCRIPTION, evenGameCore };
