#!/usr/bin/env node
import readline from "readline-sync";
import { askUserName, getRandomInt, askUser, isSumCorrect, isMultiplicationCorrect, isSubstractionCorrect, calculateSum, calculateSubstraction, calculateMultiplication, sumResult, substractionResult } from "../src/index.js";

console.log("Welcome to the Brain Games!");

let userName = '';
askUserName("May I have your name? ");
console.log(userName);

console.log("What is the result of the expression?");

calculateSum();

const goToSubstraction = sumResult === "Correct!" ? calculateSubstraction() : '';

const goToMultiplication = substractionResult === "Correct!" ? calculateMultiplication() : '';
