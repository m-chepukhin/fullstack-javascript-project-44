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
}

const askUser = () => {
  const answer = readline.question("Your answer: ");
  return answer;
};

const correctHiddenInteger = (userAnswer, hiddenInteger) =>
  Number(userAnswer) === hiddenInteger;

const currentElementOfProgression = (start, index, step) => start + index * step;

const makeProgression = () => {
  let REPEAT_COUNT_PROGRESSION = getRandomArbitrary(5, 10);
  const firstIntegerOfProgression = getRandomInt(9);
  const stepOfProgression = getRandomInt(20);
  let hiddenInteger = 0;
  let index = 0;
  let randomIndex = getRandomInt(REPEAT_COUNT_PROGRESSION);
  let resultProgression = `${currentElementOfProgression(firstIntegerOfProgression, index, stepOfProgression)}`;

  for (index = 1; index <= REPEAT_COUNT_PROGRESSION; index += 1) {
    if (randomIndex === index) {
      hiddenInteger = currentElementOfProgression(firstIntegerOfProgression, index, stepOfProgression);
      resultProgression = `${resultProgression} ..`;
    } else {
      resultProgression = `${resultProgression} ${currentElementOfProgression(firstIntegerOfProgression, index, stepOfProgression)}`;
    }
  }
  return resultProgression;
};

const addProgression = (userName) => {
  userAnswer = "";
  // REPEAT_COUNT = getRandomArbitrary(5, 10);
  // const firstIntegerOfProgression = getRandomInt(9);
  // const stepOfProgression = getRandomInt(20);
  // let hiddenInteger = 0;
  // let index = 0;
  // let randomIndex = getRandomInt(REPEAT_COUNT);
  // let resultProgression = `${currentElementOfProgression(firstIntegerOfProgression, index, stepOfProgression)}`;

  // for (index = 1; index <= REPEAT_COUNT; index += 1) {
  //   if (randomIndex === index) {
  //     hiddenInteger = currentElementOfProgression(firstIntegerOfProgression, index, stepOfProgression);
  //     resultProgression = `${resultProgression} ..`;
  //   } else {
  //     resultProgression = `${resultProgression} ${currentElementOfProgression(firstIntegerOfProgression, index, stepOfProgression)}`;
  //   }
  // }

  console.log(`Question: ${makeProgressionProgression()}`);
  userAnswer = askUser();

  for (let i = 0; i < REPEAT_COUNT; i += 1) {

  if (correctHiddenInteger(userAnswer, hiddenInteger)) {
    console.log("Correct!");
    makeProgression();
    console.log(`Question: ${makeProgression()}`);
    userAnswer = askUser();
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

export {
  askUserName,
  getRandomInt,
  askUser,
  addProgression,
  getRandomArbitrary
};
