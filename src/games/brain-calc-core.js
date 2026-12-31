import { gameSource, getRandomInt } from "../index.js";

const CALC_GAME_DESCRIPTION = "What is the result of the expression?";
const calcGameCore = () => {
  const firstRandomInteger = getRandomInt(1, 100);
  const secondRandomInteger = getRandomInt(1, 100);
  const operators = ["+", "-", "*"];
  const operator = operators[getRandomInt(0, operators.length - 1)];
  const rightAnswer = (firstRandomInteger, secondRandomInteger, operator) => {
    let result = 0;
    switch (operator) {
      case "+":
        result = firstRandomInteger + secondRandomInteger;
        break;
      case "-":
        result = firstRandomInteger - secondRandomInteger;
        break;
      case "*":
        result = firstRandomInteger * secondRandomInteger;
        break;
      default:
        throw new Error("Неверный знак");
    }
    return result;
  };
  const finalQuestion = [firstRandomInteger, operator, secondRandomInteger];

  return [
    finalQuestion.join(" "),
    String(rightAnswer(firstRandomInteger, secondRandomInteger, operator)),
  ];
};

export { gameSource, CALC_GAME_DESCRIPTION, calcGameCore };
