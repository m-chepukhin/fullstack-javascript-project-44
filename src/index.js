import readline from "readline-sync";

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

export {
  getRandomInt,
  askUser,
  getRandomArbitrary
};
