import readline from "readline-sync";

const getRandomInt = (min = 0, max = 100) => {
  let rand = min + Math.random() * (max + 1 - min);
  return Math.floor(rand);
}

const askUser = () => {
  const answer = readline.question("Your answer: ");
  return answer;
};

export { getRandomInt, askUser };
