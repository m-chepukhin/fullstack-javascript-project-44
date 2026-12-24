#!/usr/bin/env node
import { askUserName } from "../src/index.js";
import { calculateSum, calculateSubstraction, calculateMultiplication } from "../src/games/brain-calc-core.js"

console.log("Welcome to the Brain Games!");

const userName = askUserName();
let substractionResult = '';
let sumResult = '';

console.log("What is the result of the expression?");

sumResult = calculateSum(userName);
substractionResult = calculateSubstraction(userName, sumResult);
calculateMultiplication(userName, substractionResult);
