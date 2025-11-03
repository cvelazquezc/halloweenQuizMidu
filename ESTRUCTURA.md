# 🎃 Estructura Generada - Halloween Quiz Midu

## 📦 Árbol de Carpetas

```
halloweenquizMidu/
│
├── 📁 src/
│   ├── 📁 retos/
│   │   ├── 📁 reto1/
│   │   │   └── 📄 index.ts          (Solución - Suma)
│   │   ├── 📁 reto2/
│   │   │   └── 📄 index.ts          (Solución - Reversa String)
│   │   └── 📁 reto3/
│   │       └── 📄 index.ts          (Solución - Números Pares)
│   └── 📄 index.ts                  (Archivo principal)
│
├── 📁 tests/
│   ├── 📄 reto1.test.ts             (Tests - Suma)
│   ├── 📄 reto2.test.ts             (Tests - Reversa String)
│   └── 📄 reto3.test.ts             (Tests - Números Pares)
│
├── 📁 coverage/                      (Se genera al ejecutar tests con cobertura)
├── 📁 dist/                          (Se genera al compilar con `npm run build`)
├── 📁 node_modules/                  (Se crea después de `npm install`)
│
├── 📄 package.json                   (Dependencias y scripts)
├── 📄 tsconfig.json                  (Configuración TypeScript
├── 📄 jest.config.js                 (Configuración Jest)
├── 📄 README.md                      (Documentación principal)
├── 📄 TESTS_GUIDE.md                 (Guía detallada de testing)
├── 📄 create-reto.sh                 (Script para crear retos rápidamente)
├── 📄 .gitignore                     (Archivos ignorados por Git)
└── 📄 ESTRUCTURA.md                  (Este archivo)
```

## 🚀 Primeros Pasos

### 1. Instalar dependencias
```bash
npm install
```

### 2. Ejecutar los tests de ejemplo
```bash
npm test
```

Deberías ver algo como:
```
PASS  tests/reto1.test.ts
PASS  tests/reto2.test.ts
PASS  tests/reto3.test.ts

Test Suites: 3 passed, 3 total
Tests:       13 passed, 13 total
```

### 3. Ver cobertura de tests
```bash
npm run test:coverage
```

## 📝 Agregar un Nuevo Reto

### Opción 1: Manual
```bash
# 1. Crear carpeta del reto
mkdir src/retos/reto4

# 2. Crear archivo de solución
touch src/retos/reto4/index.ts

# 3. Crear archivo de tests
touch tests/reto4.test.ts
```

### Opción 2: Con Script
```bash
./create-reto.sh 4
```

Esto crea automáticamente:
- `src/retos/reto4/index.ts`
- `tests/reto4.test.ts`

## 📚 Retos Incluidos

### ✅ Reto 1: Suma
- **Función**: `suma(a: number, b: number): number`
- **Tests**: 4 casos (positivos, negativos, mixtos, cero)

### ✅ Reto 2: Reversa de String
- **Función**: `reverseString(str: string): string`
- **Tests**: 5 casos (simple, complejo, vacío, un carácter, números)

### ✅ Reto 3: Números Pares
- **Función**: `evenNumbers(arr: number[]): number[]`
- **Tests**: 5 casos (filtro, vacío, todos pares, array vacío, incluye cero)

## 🛠️ Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm test` | Ejecuta todos los tests |
| `npm run test:watch` | Tests en modo observación (watch) |
| `npm run test:coverage` | Tests con reporte de cobertura |
| `npm run build` | Compila TypeScript a JavaScript |
| `npm run dev` | Ejecuta el archivo principal |

## 🎯 Estructura de un Reto

### Archivo de Solución: `src/retos/retoN/index.ts`
```typescript
/**
 * Reto N: [Descripción del reto]
 */

export function nombreFuncion(parametro: tipo): tipoRetorno {
  // Tu solución aquí
  return resultado;
}
```

### Archivo de Tests: `tests/retoN.test.ts`
```typescript
import { nombreFuncion } from '../src/retos/retoN/index';

describe('Reto N: [Descripción]', () => {
  test('caso 1', () => {
    expect(nombreFuncion(entrada)).toEqual(salida);
  });

  test('caso 2', () => {
    expect(nombreFuncion(entrada)).toEqual(salida);
  });
});
```

## 🔧 Configuración

### `package.json`
- Define las dependencias (Jest, TypeScript, ts-jest)
- Define los scripts de npm
- Metadatos del proyecto

### `tsconfig.json`
- Target: ES2020
- Module system: CommonJS
- Strict mode: habilitado
- Resolución de módulos configurada

### `jest.config.js`
- Preset: ts-jest (para compilar TypeScript)
- Environment: Node.js
- Cobertura: habilitada para archivos en `src/**`

## 📊 Cobertura de Tests

Después de ejecutar `npm run test:coverage`, encontrarás:
- `coverage/index.html` - Reporte visual en HTML
- `coverage/lcov.info` - Archivo para CI/CD
- Terminal output - Resumen de cobertura

## 🎓 Aprender Más

- Ver `README.md` para descripción general
- Ver `TESTS_GUIDE.md` para guía completa de Jest
- Ver código de ejemplos en `src/retos/reto[1-3]/`
- Ver tests de ejemplos en `tests/reto[1-3].test.ts`

## ✨ Características

✅ TypeScript completamente tipado  
✅ Jest configurado y listo  
✅ Ejemplos de retos incluidos  
✅ Tests de ejemplo para cada reto  
✅ Script para crear retos rápidamente  
✅ Configuración de cobertura  
✅ Modo watch para desarrollo  
✅ Documentación completa  

---

¡Listo para empezar! 🚀
