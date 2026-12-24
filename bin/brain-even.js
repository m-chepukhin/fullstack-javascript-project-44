#!/usr/bin/env node
import { askUserName } from "../src/index.js";
import { isEven } from "../src/games/brain-even-core.js"

console.log("Welcome to the Brain Games!");

const userName = askUserName();

console.log('Answer "yes" if the number is even, otherwise answer "no".');

isEven(userName);