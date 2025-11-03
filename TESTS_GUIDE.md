# 📋 Guía de Uso de Tests con Jest

## 🎯 Estructura General

```
src/retos/
├── reto1/
│   └── index.ts           # Solución del reto 1
├── reto2/
│   └── index.ts           # Solución del reto 2
└── reto3/
    └── index.ts           # Solución del reto 3

tests/
├── reto1.test.ts          # Tests del reto 1
├── reto2.test.ts          # Tests del reto 2
└── reto3.test.ts          # Tests del reto 3
```

## 📝 Ejemplo Completo de un Reto

### Paso 1: Crear la solución
`src/retos/reto4/index.ts`
```typescript
export function isPalindrome(word: string): boolean {
  const clean = word.toLowerCase().replace(/[^a-z0-9]/g, '');
  return clean === clean.split('').reverse().join('');
}
```

### Paso 2: Crear los tests
`tests/reto4.test.ts`
```typescript
import { isPalindrome } from '../src/retos/reto4/index';

describe('Reto 4: Validar Palíndromo', () => {
  test('debe reconocer un palíndromo simple', () => {
    expect(isPalindrome('ama')).toBe(true);
  });

  test('debe reconocer un no-palíndromo', () => {
    expect(isPalindrome('hola')).toBe(false);
  });

  test('debe ignorar espacios y puntuación', () => {
    expect(isPalindrome('A man, a plan, a canal: Panama')).toBe(true);
  });

  test('debe ser insensible a mayúsculas', () => {
    expect(isPalindrome('Radar')).toBe(true);
  });
});
```

### Paso 3: Ejecutar los tests
```bash
npm test -- reto4
```

## 🧪 Sintaxis Común de Jest

### Assertions (Afirmaciones)

```typescript
// Igualdad exacta
expect(valor).toBe(esperado);
expect(valor).toEqual(esperado);

// Booleanos
expect(valor).toBeTruthy();
expect(valor).toBeFalsy();

// Números
expect(valor).toBeGreaterThan(5);
expect(valor).toBeLessThan(10);
expect(valor).toBeCloseTo(3.14, 2);

// Strings
expect(texto).toContain('substring');
expect(texto).toMatch(/regex/);

// Arrays
expect(array).toContain(elemento);
expect(array).toHaveLength(3);

// Excepciones
expect(() => miFunc()).toThrow();
expect(() => miFunc()).toThrow(MiError);

// Objetos
expect(objeto).toHaveProperty('propiedad');
expect(objeto).toMatchObject({ propiedad: 'valor' });
```

### Estructura de Tests

```typescript
describe('Suite de pruebas', () => {
  beforeAll(() => {
    // Se ejecuta UNA VEZ antes de todos los tests
  });

  beforeEach(() => {
    // Se ejecuta ANTES de cada test
  });

  test('primer test', () => {
    expect(true).toBe(true);
  });

  test('segundo test', () => {
    expect(1 + 1).toBe(2);
  });

  afterEach(() => {
    // Se ejecuta DESPUÉS de cada test
  });

  afterAll(() => {
    // Se ejecuta UNA VEZ después de todos los tests
  });
});
```

## 🚀 Comandos Útiles

```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests de un archivo específico
npm test -- reto1

# Ejecutar tests en modo watch (re-ejecuta al cambiar código)
npm run test:watch

# Ver cobertura de tests
npm run test:coverage

# Ejecutar un test específico por nombre
npm test -- --testNamePattern="debe sumar"

# Ejecutar tests sin caché
npm test -- --clearCache

# Ejecutar tests en modo verbose
npm test -- --verbose

# Compilar TypeScript
npm run build
```

## 📊 Cobertura de Tests

Ejecuta `npm run test:coverage` para ver:
- **Statements**: % de líneas ejecutadas
- **Branches**: % de ramas (if/else) cubiertas
- **Functions**: % de funciones ejecutadas
- **Lines**: % de líneas cubiertas

El reporte HTML estará en `coverage/index.html`

## 🔧 Configuración de Jest

El archivo `jest.config.js` contiene la configuración:

```javascript
{
  preset: 'ts-jest',           // Usa ts-jest para TypeScript
  testEnvironment: 'node',     // Ambiente Node.js
  roots: ['<rootDir>/src', '<rootDir>/tests'],  // Dónde buscar tests
  testMatch: ['**/?(*.)+(spec|test).ts'],       // Patrón de nombres
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  collectCoverageFrom: ['src/**/*.ts', '!src/**/*.d.ts'],
}
```

## 💡 Tips y Buenas Prácticas

1. **Nombres descriptivos**: Usa `test('debe hacer X')` en lugar de `test('works')`
2. **Un concepto por test**: Cada test debe probar solo una cosa
3. **AAA Pattern**: Arrange (preparar), Act (actuar), Assert (verificar)
4. **Test edge cases**: Prueba casos límite y valores especiales
5. **Keep it DRY**: Usa `beforeEach` para configuración común

## 🐛 Debugging

```typescript
// Agregar console.log
test('debug test', () => {
  const resultado = miFunc();
  console.log(resultado);  // Ejecuta: npm test -- --verbose
  expect(resultado).toBe(esperado);
});

// Usar only para ejecutar un test específico
test.only('solo este test', () => {
  expect(true).toBe(true);
});

// Saltar un test
test.skip('saltar este test', () => {
  expect(true).toBe(true);
});
```

---

¡Felicidades! 🎉 Ya tienes una estructura completa para trabajar con tests en TypeScript.
