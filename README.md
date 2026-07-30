# ReelRoom

Nền tảng xem phim ngắn cho cộng đồng sinh viên — khám phá phim theo trường, ê-kíp,
bảng xếp hạng, và cho phép sinh viên nộp phim của mình.

## Stack

- **Next.js 16** (App Router, TypeScript) — `src/app`
- **Prisma + PostgreSQL** cho dữ liệu — `prisma/schema.prisma`
- Design system CSS thuần (biến theme dark/light) — `src/styles`

## Cấu trúc thư mục

```
src/
  app/                      routes (App Router)
    (auth)/login            /login  — layout riêng, không có AppShell
    (auth)/register         /register
    schools/                /schools, /schools/[slug]
    crews/                  /crews, /crews/[slug]
    films/[slug]/           trang chi tiết phim
    leaderboard/            bảng xếp hạng
    upload/                 form nộp phim
    profile/[username]/     trang cá nhân
    api/films/              route API mẫu (đọc từ mock-data, sau này đổi sang Prisma)
    layout.tsx              root layout: fonts, ThemeScript (chống nháy theme)
    page.tsx                trang Khám phá (home)
    globals.css             import theme.css + design-system.css

  components/
    layout/                 AppShell, SiteHeader, SiteRail, SiteFooter
    theme/                  ThemeScript (inline, chạy trước hydrate) + ThemeToggle (client)
    film/                   FilmCard, FilmGrid, FilmHero
    school/                 SchoolPill

  lib/
    db.ts                   Prisma client singleton
    mock-data.ts            dữ liệu mẫu — xoá dần khi nối Prisma thật
    nav.ts                  cấu hình menu điều hướng
    utils.ts                format thời lượng / lượt xem

  styles/
    theme.css               CSS variables cho data-theme="dark" | "light"
    design-system.css       toàn bộ class UI (rail phim, hero, card, pill...)

  types/index.ts             Film, School, Crew

prisma/schema.prisma          User, School, Crew, CrewMember, Film, Comment, Like
design/                       mockup HTML/CSS/JS tĩnh gốc — chỉ để tham chiếu thiết kế
```

## Theme sáng / tối

`ThemeScript` set `data-theme` lên `<html>` trước khi React hydrate (đọc từ
`localStorage`, fallback theo `prefers-color-scheme`) để tránh nháy màn hình.
`ThemeToggle` (trong header) đổi theme và lưu lại lựa chọn.

## Bắt đầu

```bash
npm install
cp .env.example .env   # điền DATABASE_URL thật
npm run db:generate    # generate Prisma client
npm run db:migrate     # khi đã có Postgres, tạo bảng theo schema
npm run dev
```

Hiện `lib/mock-data.ts` đang cấp dữ liệu cho toàn bộ trang để UI chạy được ngay
mà chưa cần database. Khi nối Prisma thật, thay các import từ `mock-data`
bằng query qua `lib/db.ts` trong từng route/page (Server Component).
