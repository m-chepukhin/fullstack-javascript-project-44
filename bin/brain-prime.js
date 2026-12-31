#!/usr/bin/env node
import { PRIME_GAME_DESCRIPTION, primeGameCore } from "../src/games/brain-prime-core.js";
import { gameSource } from "../src/index.js";

gameSource(PRIME_GAME_DESCRIPTION, primeGameCore);
