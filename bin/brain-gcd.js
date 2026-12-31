#!/usr/bin/env node
import { GCD_GAME_DESCRIPTION, GCDGameCore } from "../src/games/brain-gcd-core.js";
import { gameSource } from "../src/index.js";

gameSource(GCD_GAME_DESCRIPTION, GCDGameCore);
