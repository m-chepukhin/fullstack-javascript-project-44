import readline from "readline-sync";

const askUserName = (welcomeWord = "Your answer: ") => {
  const askName = readline.question(welcomeWord);
  console.log(`Hello, ${askName}!`);
  return askName;
};


export { askUserName };
