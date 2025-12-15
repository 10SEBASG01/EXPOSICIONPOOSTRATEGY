import { CompressionStrategy } from "./CompressionStrategy"

export class MaximumCompression implements CompressionStrategy {
    compress(file: string): string {
        return `Archivo "${file}" comprimido al máximo`
    }
}
