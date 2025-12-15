import { CompressionStrategy } from "./CompressionStrategy"

export class BalancedCompression implements CompressionStrategy {
    compress(file: string): string {
        return `Archivo "${file}" comprimido de forma balanceada`
    }
}
