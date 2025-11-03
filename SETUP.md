# Setup Inicial - Halloween Quiz Midu

## 📋 Checklist de Configuración

### ✅ Paso 1: Instalación de Dependencias
```bash
npm install
```

Esto instalará:
- Jest ^29.5.0
- TypeScript ^5.0.0
- ts-jest ^29.1.0
- @types/jest ^29.5.0
- @types/node ^20.0.0

### ✅ Paso 2: Verificar Instalación
```bash
npm test
```

Deberías ver:
```
PASS  tests/reto1.test.ts
PASS  tests/reto2.test.ts
PASS  tests/reto3.test.ts
PASS  tests/ejemplo-avanzado.test.ts

Test Suites: 4 passed, 4 total
Tests:       24+ passed, 24+ total
Snapshots:   0 total
Time:        X.XXXs
```

### ✅ Paso 3: (Opcional) Inicializar Git
```bash
git init
git add .
git commit -m "Initial commit: Jest + TypeScript setup"
```

### ✅ Paso 4: (Opcional) Crear rama de desarrollo
```bash
git checkout -b develop
```

---

## 📚 Primeras Acciones

### Ver Documentación
```bash
# Guía rápida (5 min)
cat QUICKSTART.md

# Estructura completa (10 min)
cat ESTRUCTURA.md

# Guía detallada de Jest (20 min)
cat TESTS_GUIDE.md
```

### Ejecutar Tests
```bash
# Una sola vez
npm test

# En modo watch
npm run test:watch

# Con cobertura
npm run test:coverage
```

### Crear un Nuevo Reto
```bash
./create-reto.sh 4
```

Esto crea:
- `src/retos/reto4/index.ts`
- `tests/reto4.test.ts`

---

## 🛠️ Comandos Útiles

```bash
# Instalar dependencias
npm install

# Tests
npm test                  # Ejecutar todos
npm run test:watch       # Modo watch
npm run test:coverage    # Con cobertura

# Build
npm run build            # Compilar TypeScript

# Desarrollo
npm run dev              # Ejecutar archivo principal

# Crear reto
./create-reto.sh N       # Crear reto N rápidamente
```

---

## 📖 Documentación

| Archivo | Contenido | Tiempo |
|---------|-----------|--------|
| QUICKSTART.md | Inicio rápido | 5 min |
| ESTRUCTURA.md | Detalles de estructura | 10 min |
| TESTS_GUIDE.md | Guía completa de Jest | 20 min |
| README.md | Descripción general | 5 min |
| RESUMEN.md | Este proyecto | 5 min |

---

## 🎓 Ejemplos

### Reto Simple
- Archivo: `src/retos/reto1/index.ts`
- Test: `tests/reto1.test.ts`
- Concepto: Función simple

### Reto Intermedio
- Archivo: `src/retos/reto2/index.ts`
- Test: `tests/reto2.test.ts`
- Concepto: Strings y arrays

### Reto Avanzado
- Archivo: `src/retos/ejemplo-avanzado/index.ts`
- Test: `tests/ejemplo-avanzado.test.ts`
- Concepto: Clases, beforeEach, múltiples assertions

---

## 🚀 Próximas Acciones

1. Ejecuta `npm install`
2. Ejecuta `npm test` para verificar
3. Lee QUICKSTART.md
4. Crea tu primer reto con `./create-reto.sh 4`
5. ¡Desarrolla!

---

## 💡 Tips

- Usa `npm run test:watch` mientras desarrollas
- Lee TESTS_GUIDE.md para aprender patrones de testing
- El script `create-reto.sh` automatiza la creación
- La cobertura se genera en `coverage/index.html`

---

¡Bienvenido al proyecto! 🎃
