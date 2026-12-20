import readline from "readline-sync";

const askUserName = (welcomeWord = "May I have your name? ") => {
    let userName = readline.question(welcomeWord);
    console.log(`Hello, ${userName}!`);
    return userName;
};

const getRandomInt = (max = 99) => {
  return Math.floor(Math.random() * max);
};

const askUser = () => {
  const answer = readline.question("Your answer: ");
  return answer;
};

const isSumCorrect = (userAnswer, firstRandomInteger, secondRandomInteger) =>
  Number(userAnswer) === firstRandomInteger + secondRandomInteger; // была ошибка, не привел ответ пользователя к числу

const isSubstractionCorrect = (userAnswer, firstRandomInteger, secondRandomInteger) =>
  Number(userAnswer) === firstRandomInteger - secondRandomInteger;

const isMultiplicationCorrect = (userAnswer, firstRandomInteger, secondRandomInteger) =>
  Number(userAnswer) === firstRandomInteger * secondRandomInteger;

let userAnswer = "";
let firstRandomInteger = getRandomInt(99);
let secondRandomInteger = getRandomInt(99);
let sumResult = "";
let substractionResult = "";

const calculateSum = (userName) => {
  userAnswer = "";
  firstRandomInteger = getRandomInt(99);
  secondRandomInteger = getRandomInt(99);

  const correctSum = (firstRandomInteger, secondRandomInteger) => {
    return firstRandomInteger + secondRandomInteger;
  };

  console.log(`Question: ${firstRandomInteger} + ${secondRandomInteger}`);
  userAnswer = askUser();

  if (isSumCorrect(userAnswer, firstRandomInteger, secondRandomInteger)) {
    console.log("Correct!");
    sumResult = "Correct!";
    return sumResult;
  } else {
    console.log(
      `'${userAnswer}' is the wrong answer ;(. The correct answer was '${correctSum(firstRandomInteger, secondRandomInteger)}'.`,
    );
    console.log(`Let's try again, ${userName}!`);
    return;
}
};

const goToSubstraction = sumResult === "Correct!" ? calculateSubstraction() : '';

const calculateSubstraction = (userName) => {
  userAnswer = "";
  firstRandomInteger = getRandomInt(99);
  secondRandomInteger = getRandomInt(99);
  
  const correctSubstraction = (firstRandomInteger, secondRandomInteger) => {
    return firstRandomInteger - secondRandomInteger;
  };

  console.log(`Question: ${firstRandomInteger} - ${secondRandomInteger}`);
  userAnswer = askUser();

  if (isSubstractionCorrect(userAnswer, firstRandomInteger, secondRandomInteger)) {
    console.log("Correct!");
    substractionResult = "Correct!";
    return substractionResult;
  } else {
    console.log(
      `'${userAnswer}' is the wrong answer ;(. The correct answer was '${correctSubstraction(firstRandomInteger, secondRandomInteger)}'.`,
    );
    console.log(`Let's try again, ${userName}!`);
    return;
  }
};

const goToMultiplication = substractionResult === "Correct!" ? calculateMultiplication() : '';

const calculateMultiplication = (userName) => {
  userAnswer = "";
  firstRandomInteger = getRandomInt(9);
  secondRandomInteger = getRandomInt(9);

  const correctMultiplication = (firstRandomInteger, secondRandomInteger) => {
    return firstRandomInteger * secondRandomInteger;
  };

  console.log(`Question: ${firstRandomInteger} * ${secondRandomInteger}`);
  userAnswer = askUser();

  if (isMultiplicationCorrect(userAnswer, firstRandomInteger, secondRandomInteger)) {
    console.log("Correct!");
  } else {
    console.log(
      `'${userAnswer}' is the wrong answer ;(. The correct answer was '${correctMultiplication(firstRandomInteger, secondRandomInteger)}'.`,
    );
    console.log(`Let's try again, ${userName}!`);
    return;
  }
  console.log(`Congratulations, ${userName}!`);
};


export { askUserName, getRandomInt, askUser, isSumCorrect, isMultiplicationCorrect, isSubstractionCorrect, calculateSum, calculateSubstraction, calculateMultiplication, sumResult, substractionResult };