# Flowzen

Flowzen, local-first calisan ve Notion + Jira hissini birlestiren bir task yonetim ve ekip is birligi uygulamasidir.

## Teknoloji Yigini

- React + TypeScript (strict)
- Vite
- Ant Design
- Zustand (persist middleware)
- LocalStorage (service abstraction)
- Recharts
- dnd-kit
- Framer Motion

## Kurulum Komutlari

```bash
npm install
npm run dev
```

## Scriptler

```bash
npm run dev
npm run build
npm run preview
npm run lint
npm run lint:fix
npm run typecheck
npm run format
```

## Klasor Yapisi

```text
src/
├── app/
├── pages/
├── features/
├── components/
├── layouts/
├── hooks/
├── store/
├── services/
├── types/
├── utils/
├── constants/
└── styles/
```

## Mimari Ozeti

- `app/`: router, provider, tema bootstrap
- `store/`: auth, task ve ui state
- `services/`: localStorage uzerinden backend simulasyonu
- `features/`: auth/tasks/analytics/activity/team/ai domain modulleri
- `pages/`: route-level ekranlar
- `layouts/`: SaaS benzeri shell navigation

## Ozellikler

- Local auth (register/login/logout + session restore + protected route)
- Dashboard KPI kartlari ve aktiviteler
- Task CRUD + Kanban drag and drop
- Task detay + yorum sistemi
- Team simulasyonu ve atama
- Analytics grafikler
- Tema kaliciligi (light/dark)
- Klavye kisayolu (`N` yeni task)
- Arama / filtre / siralama
- Toast geri bildirimleri, loading skeleton, 404
- Mock AI panel (task ozet + oncelik onerisi)

## Calistirma Adimlari

1. `npm install`
2. `npm run dev`
3. Tarayicida Vite'in verdigi adrese git (`http://localhost:5173`)
4. Kayit ol veya giris yaparak uygulamayi kullan
