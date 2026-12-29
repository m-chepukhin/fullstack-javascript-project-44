#!/usr/bin/env node
import { evenGameCore, IS_EVEN_GAME_DESCRIPTION } from "../src/games/brain-even-core.js";
import { gameSource } from "../src/index.js";

gameSource(IS_EVEN_GAME_DESCRIPTION, evenGameCore);
