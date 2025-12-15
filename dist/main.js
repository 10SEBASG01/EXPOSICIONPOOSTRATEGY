"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Compressor_1 = require("./Compressor");
const FastCompression_1 = require("./strategies/FastCompression");
const BalancedCompression_1 = require("./strategies/BalancedCompression");
const MaximumCompression_1 = require("./strategies/MaximumCompression");
// Crear el contexto
const compressor = new Compressor_1.Compressor();
// Usar compresión rápida
compressor.setStrategy(new FastCompression_1.FastCompression());
console.log(compressor.compressFile("documento.pdf"));
// Cambiar a compresión balanceada
compressor.setStrategy(new BalancedCompression_1.BalancedCompression());
console.log(compressor.compressFile("documento.pdf"));
// Cambiar a compresión máxima
compressor.setStrategy(new MaximumCompression_1.MaximumCompression());
console.log(compressor.compressFile("documento.pdf"));
