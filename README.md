# Vue Tree Store

## Стек

- Vue 3 (Composition API, `<script setup>`)
- TypeScript
- Vite
- Vitest (unit-тесты + бенчмарки производительности)
- AgGrid Community + Enterprise (Tree Data)

## Установка и запуск

```bash
npm install
npm run dev            # запуск дев-сервера
npm run build           # сборка + проверка типов (vue-tsc)
npm run test              # unit-тесты
npm run test:coverage     # тесты с покрытием
npm run bench              # бенчмарк производительности TreeStore
npm run lint                # ESLint
```

## Структура репозитория

```
src/
├── TreeStore/
│   ├── TreeStore.ts                      # класс-хранилище
│   ├── TreeStore.types.ts                # типы TreeItem/TreeItemId
│   ├── TreeStore.test.ts                 # unit-тесты
│   ├── TreeStore.fixtures.ts             # тестовые данные (переиспользуются в тестах компонента)
│   └── TreeStore.testDataGenerator.ts    # генератор больших датасетов для бенчмарка
├── components/
│   ├── TreeGrid.vue                      # Vue-компонент таблицы
│   └── TreeGrid.test.ts
├── App.vue
└── main.ts

benchmark/
└── TreeStore.bench.ts
```

## Тесты

- `TreeStore.test.ts` — unit-тесты на все публичные методы.
- `TreeGrid.test.ts` — рендер компонента.
- `benchmark/TreeStore.bench.ts` — замеры производительности на 10k/100k элементов.