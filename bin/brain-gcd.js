#!/usr/bin/env node
import readline from "readline-sync";
import { askUserName, getRandomInt, askUser, calculateGCD, gcd } from "../src/index.js";

console.log("Welcome to the Brain Games!");

const userName = askUserName();

console.log("Find the greatest common divisor of given numbers.");

calculateGCD(userName);