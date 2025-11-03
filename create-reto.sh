#!/bin/bash
# Script para crear rápidamente un nuevo reto

# Validar que se proporcione el número del reto
if [ -z "$1" ]; then
  echo "❌ Uso: ./create-reto.sh <numero>"
  echo "Ejemplo: ./create-reto.sh 4"
  exit 1
fi

RETO=$1
RETO_PATH="src/retos/reto${RETO}"

# Verificar si ya existe
if [ -d "$RETO_PATH" ]; then
  echo "⚠️  El reto${RETO} ya existe en $RETO_PATH"
  exit 1
fi

# Crear directorio
mkdir -p "$RETO_PATH"

# Crear archivo de solución
cat > "$RETO_PATH/index.ts" << 'EOF'
/**
 * Reto ${RETO}: [Descripción]
 */

export function miSolucion(): void {
  // Tu solución aquí
}
EOF

# Crear archivo de test
cat > "tests/reto${RETO}.test.ts" << 'EOF'
import { miSolucion } from '../src/retos/reto${RETO}/index';

describe('Reto ${RETO}: [Descripción]', () => {
  test('debe hacer algo', () => {
    expect(miSolucion()).toBe(undefined);
  });
});
EOF

echo "✅ Reto${RETO} creado exitosamente!"
echo "📂 Archivos creados:"
echo "   - $RETO_PATH/index.ts"
echo "   - tests/reto${RETO}.test.ts"
