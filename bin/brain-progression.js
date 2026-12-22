#!/usr/bin/env node
import readline from "readline-sync";
import { askUserName, getRandomInt, askUser, addProgression, getRandomArbitrary } from "../src/index.js";

console.log("Welcome to the Brain Games!");

const userName = askUserName();

console.log("What number is missing in the progression?");

addProgression(userName);