# Meditation App (Expo + TypeScript)

Простейшая структура Expo-приложения для медитаций с:

- React Navigation (Stack)
- SafeAreaProvider + SafeAreaView
- NativeWind (Tailwind-подобный стиль)
- Чистой структурой `/src`

## Структура

- `App.tsx` — корневой файл, провайдеры и стек навигации (Paywall -> Meditations)
- `src/screens` — экраны (`PaywallScreen`, `MeditationsScreen`)
- `src/components` — переиспользуемые компоненты (`ScreenContainer`, `PrimaryButton`)
- `src/context` — глобальный контекст (`AppContext`)
- `src/services` — сервисы и API (`api.ts`)
- `src/data` — статические данные (`meditations.ts`)

## Запуск

```bash
npm install
npx expo start
```

