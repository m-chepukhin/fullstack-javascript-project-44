#!/usr/bin/env node
import { askUserName } from "../src/index.js";
import { calculateGCD } from "../src/games/brain-gcd-core.js";

console.log("Welcome to the Brain Games!");

const userName = askUserName();

console.log("Find the greatest common divisor of given numbers.");

calculateGCD(userName);