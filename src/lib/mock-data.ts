import { Film, School, Crew } from "@/types";

// Placeholder catalogue so routes render real layouts before the database is wired up.
// Replace with Prisma queries once `prisma/schema.prisma` has been migrated (see src/lib/db.ts).

export const SCHOOLS: School[] = [
  { id: "sk-da", slug: "dh-san-khau-dien-anh", name: "ĐH Sân Khấu Điện Ảnh" },
  { id: "fpt", slug: "dh-fpt", name: "ĐH FPT" },
  { id: "nv", slug: "dh-khxhnv", name: "ĐH KHXH&NV" },
  { id: "rmit", slug: "rmit-vietnam", name: "RMIT Việt Nam" },
];

export const CREWS: Crew[] = [
  { id: "crew-1", slug: "hoi-dien-anh-sk-da", name: "Hội Điện Ảnh SKĐA", memberCount: 42 },
  { id: "crew-2", slug: "fpt-media-club", name: "FPT Media Club", memberCount: 31 },
];

export const FILMS: Film[] = [
  {
    id: "f-1",
    slug: "chuyen-tau-cuoi",
    title: "Chuyến Tàu Cuối",
    synopsis: "Một chuyến tàu đêm, một cuộc chia ly chưa nói hết lời.",
    durationSeconds: 12 * 60 + 40,
    genre: "Chính kịch",
    releasedAt: "2026-03-01",
    viewCount: 2300,
    thumbnailVariant: 2,
    frameCode: "B012",
    director: "Lê Bảo Châu",
    school: SCHOOLS[1],
  },
  {
    id: "f-2",
    slug: "goc-nho-sai-gon",
    title: "Góc Nhỏ Sài Gòn",
    synopsis: "Đời sống thường nhật qua lăng kính của một quán cà phê vỉa hè.",
    durationSeconds: 8 * 60 + 15,
    genre: "Tài liệu",
    releasedAt: "2026-02-10",
    viewCount: 1800,
    thumbnailVariant: 3,
    frameCode: "B013",
    director: "Độc lập",
  },
  {
    id: "f-3",
    slug: "ngay-khong-mua",
    title: "Ngày Không Mưa",
    synopsis: "Một sinh viên năm cuối đối diện với lựa chọn ở lại hay ra đi.",
    durationSeconds: 15 * 60 + 2,
    genre: "Chính kịch",
    releasedAt: "2026-01-20",
    viewCount: 3100,
    thumbnailVariant: 4,
    frameCode: "B014",
    director: "Ngô Thảo Vy",
    school: SCHOOLS[2],
  },
  {
    id: "f-4",
    slug: "hoi-uc-thang-ba",
    title: "Hồi Ức Tháng Ba",
    synopsis: "Ký ức tuổi thơ trở về trong một buổi chiều mưa tháng ba.",
    durationSeconds: 22 * 60 + 30,
    genre: "Chính kịch",
    releasedAt: "2025-12-05",
    viewCount: 4500,
    thumbnailVariant: 5,
    frameCode: "B015",
    director: "Minh Anh Trần",
    school: SCHOOLS[0],
  },
];

export const FEATURED_FILM = FILMS[3];
