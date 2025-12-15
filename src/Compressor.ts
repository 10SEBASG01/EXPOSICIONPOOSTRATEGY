import { CompressionStrategy } from "./strategies/CompressionStrategy"

export class Compressor {
    private strategy!: CompressionStrategy  // ! evita error de "no inicializada"

    // Cambiar estrategia en tiempo de ejecución
    setStrategy(strategy: CompressionStrategy): void {
        this.strategy = strategy
    }

    // Delegar compresión a la estrategia activa
    compressFile(file: string): string {
        return this.strategy.compress(file)
    }
}
