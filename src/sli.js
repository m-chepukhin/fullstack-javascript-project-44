import readline from 'readline-sync';

const askUserName = (userName) => {
    const askName = readline.question('Your answer: ');
    console.log(`Hello, ${askName}!`);
};

export default askUserName;