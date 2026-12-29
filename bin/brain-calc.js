#!/usr/bin/env node
import { gameSource, CALC_GAME_DESCRIPTION, calcGameCore } from "../src/games/brain-calc-core.js";

gameSource(CALC_GAME_DESCRIPTION, calcGameCore);
