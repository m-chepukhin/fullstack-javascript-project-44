#!/usr/bin/env node
import {
  PROGRESSION_GAME_DESCRIPTION,
  progressionGameCore,
} from "../src/games/brain-progression-core.js";
import { gameSource } from "../src/index.js";

gameSource(PROGRESSION_GAME_DESCRIPTION, progressionGameCore);
