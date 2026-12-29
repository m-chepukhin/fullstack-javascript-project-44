import readline from "readline-sync";
import { askUserName } from "../src/cli.js";

const getRandomInt = (min = 0, max = 100) => {
  let rand = min + Math.random() * (max + 1 - min);
  return Math.floor(rand);
};

const askUser = () => {
  const answer = readline.question("Your answer: ");
  return answer;
};

const greetingUserName = (text = "Welcome to the Brain Games!", question) => {
  console.log(`${text}`);
  const userName = askUserName();
  console.log(`${question}`);
  return userName;
};

const errorReport = (userName) => {
  console.log(`Let's try again, ${userName}!`);
};

const correctReport = () => {
  console.log("Correct!");
};

const congrats = (userName) => {
  console.log(`Congratulations, ${userName}!`);
};

const questionAndAnswer = (question) => {
  console.log(`Question: ${question}`);
  const userAnswer = askUser();
  return userAnswer;
};

const initiateGame = (rules, roundFunction) => {
greetingUserName(text, rules);
const [question, correctAnswer] = makeRound();
const userAnswer = questionAndAnswer(question);
if (userAnswer === correctAnswer) {
  
}
};

export { getRandomInt, askUser, greetingUserName, errorReport, congrats, questionAndAnswer, correctReport };
