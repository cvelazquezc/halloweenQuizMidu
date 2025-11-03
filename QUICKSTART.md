## 🚀 Quick Start Guide

### 1️⃣ Instalar dependencias
```bash
npm install
```

### 2️⃣ Ejecutar tests
```bash
# Todos los tests
npm test

# Un test específico
npm test -- reto1

# En modo watch
npm run test:watch

# Con cobertura
npm run test:coverage
```

### 3️⃣ Crear un nuevo reto

```bash
# Opción A: Script automático
./create-reto.sh 4

# Opción B: Manual
mkdir src/retos/reto4
touch src/retos/reto4/index.ts
touch tests/reto4.test.ts
```

### 4️⃣ Estructura básica de un reto

**`src/retos/retoN/index.ts`**
```typescript
export function miSolucion(param: string): string {
  return param;
}
```

**`tests/retoN.test.ts`**
```typescript
import { miSolucion } from '../src/retos/retoN/index';

describe('Reto N', () => {
  test('debe hacer algo', () => {
    expect(miSolucion('entrada')).toBe('salida');
  });
});
```

## 📋 Comandos Principales

| Comando | Función |
|---------|---------|
| `npm test` | Ejecutar todos los tests |
| `npm run test:watch` | Mode watch (auto-reload) |
| `npm run test:coverage` | Ver cobertura |
| `npm run build` | Compilar TypeScript |
| `./create-reto.sh N` | Crear reto rápidamente |

## 📚 Documentación

- **README.md** - Visión general del proyecto
- **ESTRUCTURA.md** - Estructura detallada
- **TESTS_GUIDE.md** - Guía completa de Jest
- **QUICKSTART.md** - Este archivo

---
¡Listo para desarrollar! 🎃
