import readline from "readline-sync";

const askUserName = (welcomeWord = "May I have your name? ") => {
  let userName = readline.question(welcomeWord);
  console.log(`Hello, ${userName}!`);
  return userName;
};

const getRandomInt = (max = 99) => {
  return Math.floor(Math.random() * max);
};

function getRandomArbitrary(min = 5, max = 11) {
  return Math.floor(Math.random() * (max - min) + min);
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

const isGCDCorrect = (userAnswer, firstRandomInteger, secondRandomInteger) =>
  Number(userAnswer) === gcd(firstRandomInteger, secondRandomInteger);

let userAnswer = "";
let firstRandomInteger = getRandomInt(99);
let secondRandomInteger = getRandomInt(99);
let sumResult = "";
let substractionResult = "";
let REPEAT_COUNT = 3;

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

const goToSubstraction = sumResult === "Correct!" ? calculateSubstraction() : "";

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

const goToMultiplication = substractionResult === "Correct!" ? calculateMultiplication() : "";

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

const gcd = (firstRandomInteger, secondRandomInteger) => {
  let firstInteger = Math.abs(firstRandomInteger);
  let secondInteger = Math.abs(secondRandomInteger);
  while (secondInteger !== 0) {
    let temp = secondInteger;
    secondInteger = firstInteger % secondInteger;
    firstInteger = temp;
  }
  return firstInteger;
};

const calculateGCD = (userName) => {
  userAnswer = "";
  firstRandomInteger = getRandomInt(9);
  secondRandomInteger = getRandomInt(9);

  const correctGCD = (firstRandomInteger, secondRandomInteger) =>
    gcd(firstRandomInteger, secondRandomInteger);

  REPEAT_COUNT = 3;

  for (let i = 0; i < REPEAT_COUNT; i += 1) {
    console.log(`Question: ${firstRandomInteger} ${secondRandomInteger}`);
    userAnswer = askUser();
    gcd(firstRandomInteger, secondRandomInteger);

    if (isGCDCorrect(userAnswer, firstRandomInteger, secondRandomInteger)) {
      console.log("Correct!");
      firstRandomInteger = getRandomInt(9);
      secondRandomInteger = getRandomInt(9);
      correctGCD(firstRandomInteger, secondRandomInteger);
    } else {
      console.log(
        `'${userAnswer}' is the wrong answer ;(. The correct answer was '${correctGCD(firstRandomInteger, secondRandomInteger)}'.`,
      );
      console.log(`Let's try again, ${userName}!`);
      return;
    }
  }
  console.log(`Congratulations, ${userName}!`);
};

const currentElementOfProgression = (start, index, step) => start + index * step;

const addProgression = (userName) => {
  userAnswer = "";
  REPEAT_COUNT = getRandomArbitrary(5, 10);
  const firstIntegerOfProgression = getRandomInt(9);
  const stepOfProgression = getRandomInt(20);
  let index = 0;
  let randomIndex = getRandomInt(REPEAT_COUNT);

  let resultProgression = `${currentElementOfProgression(firstIntegerOfProgression, index, stepOfProgression)}`;
  for (index = 1; index <= REPEAT_COUNT; index += 1) {
    
    if (randomIndex === index) {
      resultProgression = `${resultProgression} ..`;
    } else {
    resultProgression = `${resultProgression} ${currentElementOfProgression(firstIntegerOfProgression, index, stepOfProgression)}`; 
  }
  }

  console.log(`Question: ${resultProgression}`);
};

export {
  askUserName,
  getRandomInt,
  askUser,
  isSumCorrect,
  isMultiplicationCorrect,
  isSubstractionCorrect,
  calculateSum,
  calculateSubstraction,
  calculateMultiplication,
  sumResult,
  substractionResult,
  gcd,
  calculateGCD,
  addProgression,
  getRandomArbitrary
};
