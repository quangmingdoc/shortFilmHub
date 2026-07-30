# ReelRoom

Nền tảng xem phim ngắn cho cộng đồng sinh viên — khám phá phim theo trường, ê-kíp,
bảng xếp hạng, và cho phép sinh viên nộp phim của mình.

## Stack

- **Next.js 16** (App Router, TypeScript) — `src/app`
- **Prisma + MySQL** cho dữ liệu — `prisma/schema.prisma`, MySQL chạy qua Docker (`docker-compose.yml`)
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
    api/films/              route API đọc phim qua lib/queries.ts (Prisma)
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
    queries.ts              hàm truy vấn Prisma, map sang type Film/School/Crew
    nav.ts                  cấu hình menu điều hướng
    utils.ts                format thời lượng / lượt xem

  styles/
    theme.css               CSS variables cho data-theme="dark" | "light"
    design-system.css       toàn bộ class UI (rail phim, hero, card, pill...)

  types/index.ts             Film, School, Crew

prisma/schema.prisma          User, School, Crew, CrewMember, Film, Comment, Like
prisma/seed.ts                dữ liệu mẫu (trường, ê-kíp, đạo diễn, phim) để nạp vào MySQL
design/                       mockup HTML/CSS/JS tĩnh gốc — chỉ để tham chiếu thiết kế
docker-compose.yml            container MySQL 8.4 cho môi trường dev
```

## Theme sáng / tối

`ThemeScript` set `data-theme` lên `<html>` trước khi React hydrate (đọc từ
`localStorage`, fallback theo `prefers-color-scheme`) để tránh nháy màn hình.
`ThemeToggle` (trong header) đổi theme và lưu lại lựa chọn.

## Bắt đầu

```bash
npm install
cp .env.example .env    # DATABASE_URL mặc định đã khớp với docker-compose.yml
npm run docker:up       # chạy MySQL 8.4 trong Docker (cổng 3306)
npm run db:generate     # generate Prisma client
npm run db:migrate      # tạo bảng theo schema.prisma (hỏi tên migration đầu tiên)
npm run db:seed         # nạp dữ liệu mẫu: trường, ê-kíp, đạo diễn, phim
npm run dev
```

Muốn xem/sửa dữ liệu bằng UI: `npm run db:studio` (Prisma Studio, http://localhost:5555).
Muốn dừng MySQL: `npm run docker:down` (dữ liệu vẫn giữ lại trong Docker volume `mysql-data`).

Toàn bộ trang đọc dữ liệu qua `lib/queries.ts` (Prisma), không còn dùng mock data.
