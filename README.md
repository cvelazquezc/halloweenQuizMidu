# Halloween Quiz Midu - Estructura de Tests

Proyecto estructurado con TypeScript y Jest para ejecutar tests sobre retos organizados en carpetas separadas.

## Estructura del Proyecto

```
halloweenquizMidu/
├── src/
│   └── retos/
│       ├── reto1/
│       │   └── index.ts
│       ├── reto2/
│       │   └── index.ts
│       └── reto3/
│           └── index.ts
├── tests/
│   ├── reto1.test.ts
│   ├── reto2.test.ts
│   └── reto3.test.ts
├── package.json
├── tsconfig.json
├── jest.config.js
└── README.md
```

## Instalación

```bash
npm install
```

## Scripts Disponibles

- **`npm test`** - Ejecuta todos los tests una sola vez
- **`npm run test:watch`** - Ejecuta los tests en modo observación (se re-ejecutan al cambiar archivos)
- **`npm run test:coverage`** - Ejecuta tests y genera reporte de cobertura
- **`npm run build`** - Compila TypeScript a JavaScript
- **`npm run dev`** - Ejecuta el archivo principal (si existe)

## Cómo Agregar Nuevos Retos

### 1. Crear la carpeta del reto
```bash
mkdir src/retos/retoN
```

### 2. Crear el archivo de solución
`src/retos/retoN/index.ts`
```typescript
export function miSolucion(param: string): string {
  return param;
}
```

### 3. Crear el archivo de test
`tests/retoN.test.ts`
```typescript
import { miSolucion } from '../src/retos/retoN/index';

describe('Reto N: Descripción', () => {
  test('debe hacer algo', () => {
    expect(miSolucion('entrada')).toBe('salida esperada');
  });
});
```

## Ejecutar Tests

```bash
# Ejecutar todos los tests
npm test

# Ejecutar un test específico
npm test -- reto1

# Ejecutar tests en modo watch
npm run test:watch

# Ver cobertura de tests
npm run test:coverage
```

## Tecnologías

- **TypeScript** - Lenguaje tipado
- **Jest** - Framework de testing
- **ts-jest** - Integración de Jest con TypeScript

## Notas

- Los tests se buscan en la carpeta `tests/` con extensión `.test.ts` o `.spec.ts`
- Cada reto está en su propia carpeta dentro de `src/retos/`
- Los tests importan directamente del código fuente
