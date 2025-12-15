"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Compressor = void 0;
class Compressor {
    // Cambiar estrategia en tiempo de ejecución
    setStrategy(strategy) {
        this.strategy = strategy;
    }
    // Delegar compresión a la estrategia activa
    compressFile(file) {
        return this.strategy.compress(file);
    }
}
exports.Compressor = Compressor;
