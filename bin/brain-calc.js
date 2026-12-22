    #!/usr/bin/env node
import readline from "readline-sync";
import { askUserName, getRandomInt, askUser, isSumCorrect, isMultiplicationCorrect, isSubstractionCorrect, calculateSum, calculateSubstraction, calculateMultiplication, sumResult, substractionResult } from "../src/index.js";

console.log("Welcome to the Brain Games!");

const userName = askUserName();

console.log("What is the result of the expression?");

calculateSum(userName);

const goToSubstraction = sumResult === "Correct!" ? calculateSubstraction(userName) : '';

const goToMultiplication = substractionResult === "Correct!" ? calculateMultiplication(userName) : '';
