import { CompressionStrategy } from "./CompressionStrategy"

export class FastCompression implements CompressionStrategy {
    compress(file: string): string {
        return `Archivo "${file}" comprimido rápidamente`
    }
}
