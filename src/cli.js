import readline from "readline-sync";

const askUserName = (welcomeWord = "May I have your name? ") => {

  const askName = readline.question(welcomeWord);
  console.log(`Hello, ${askName}!`);
  return askName;
};


export { askUserName };
