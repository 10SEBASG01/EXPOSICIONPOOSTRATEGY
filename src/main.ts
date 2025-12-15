import { Compressor } from "./Compressor"
import { FastCompression } from "./strategies/FastCompression"
import { BalancedCompression } from "./strategies/BalancedCompression"
import { MaximumCompression } from "./strategies/MaximumCompression"

// Crear el contexto
const compressor = new Compressor()

// Usar compresión rápida
compressor.setStrategy(new FastCompression())
console.log(compressor.compressFile("documento.pdf"))

// Cambiar a compresión balanceada
compressor.setStrategy(new BalancedCompression())
console.log(compressor.compressFile("documento.pdf"))

// Cambiar a compresión máxima
compressor.setStrategy(new MaximumCompression())
console.log(compressor.compressFile("documento.pdf"))
