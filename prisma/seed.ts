import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

async function main() {
  await db.like.deleteMany();
  await db.comment.deleteMany();
  await db.film.deleteMany();
  await db.crewMember.deleteMany();
  await db.crew.deleteMany();
  await db.user.deleteMany();
  await db.school.deleteMany();

  const schools = await Promise.all(
    [
      { slug: "dh-san-khau-dien-anh", name: "ĐH Sân Khấu Điện Ảnh" },
      { slug: "dh-fpt", name: "ĐH FPT" },
      { slug: "dh-khxhnv", name: "ĐH KHXH&NV" },
      { slug: "rmit-vietnam", name: "RMIT Việt Nam" },
    ].map((school) => db.school.create({ data: school }))
  );
  const [skda, fpt, nv, rmit] = schools;

  const directors = await Promise.all(
    [
      { email: "baochau.le@example.com", username: "baochau.le", name: "Lê Bảo Châu", schoolId: fpt.id },
      { email: "docla@example.com", username: "doc.la", name: "Độc lập", schoolId: null },
      { email: "thaovy.ngo@example.com", username: "thaovy.ngo", name: "Ngô Thảo Vy", schoolId: nv.id },
      { email: "minhanh.tran@example.com", username: "minhanh.tran", name: "Minh Anh Trần", schoolId: skda.id },
      { email: "hoainam.pham@example.com", username: "hoainam.pham", name: "Phạm Hoài Nam", schoolId: rmit.id },
      { email: "yenlinh.vu@example.com", username: "yenlinh.vu", name: "Vũ Yến Linh", schoolId: skda.id },
    ].map((user) => db.user.create({ data: user }))
  );
  const [baoChau, docLap, thaoVy, minhAnh, hoaiNam, yenLinh] = directors;

  const crews = await Promise.all([
    db.crew.create({ data: { slug: "hoi-dien-anh-sk-da", name: "Hội Điện Ảnh SKĐA", schoolId: skda.id } }),
    db.crew.create({ data: { slug: "fpt-media-club", name: "FPT Media Club", schoolId: fpt.id } }),
  ]);
  const [skdaCrew, fptCrew] = crews;

  await db.crewMember.createMany({
    data: [
      { crewId: skdaCrew.id, userId: minhAnh.id, role: "lead" },
      { crewId: skdaCrew.id, userId: yenLinh.id, role: "member" },
      { crewId: fptCrew.id, userId: baoChau.id, role: "lead" },
    ],
  });

  const films = [
    {
      slug: "chuyen-tau-cuoi",
      title: "Chuyến Tàu Cuối",
      synopsis: "Một chuyến tàu đêm, một cuộc chia ly chưa nói hết lời.",
      durationSeconds: 12 * 60 + 40,
      genre: "Chính kịch",
      releasedAt: new Date("2026-03-01"),
      viewCount: 2300,
      thumbnailVariant: 2,
      frameCode: "B012",
      directorId: baoChau.id,
      schoolId: fpt.id,
      crewId: fptCrew.id,
    },
    {
      slug: "goc-nho-sai-gon",
      title: "Góc Nhỏ Sài Gòn",
      synopsis: "Đời sống thường nhật qua lăng kính của một quán cà phê vỉa hè.",
      durationSeconds: 8 * 60 + 15,
      genre: "Tài liệu",
      releasedAt: new Date("2026-02-10"),
      viewCount: 1800,
      thumbnailVariant: 3,
      frameCode: "B013",
      directorId: docLap.id,
      schoolId: null,
      crewId: null,
    },
    {
      slug: "ngay-khong-mua",
      title: "Ngày Không Mưa",
      synopsis: "Một sinh viên năm cuối đối diện với lựa chọn ở lại hay ra đi.",
      durationSeconds: 15 * 60 + 2,
      genre: "Chính kịch",
      releasedAt: new Date("2026-01-20"),
      viewCount: 3100,
      thumbnailVariant: 4,
      frameCode: "B014",
      directorId: thaoVy.id,
      schoolId: nv.id,
      crewId: null,
    },
    {
      slug: "hoi-uc-thang-ba",
      title: "Hồi Ức Tháng Ba",
      synopsis: "Ký ức tuổi thơ trở về trong một buổi chiều mưa tháng ba.",
      durationSeconds: 22 * 60 + 30,
      genre: "Chính kịch",
      releasedAt: new Date("2025-12-05"),
      viewCount: 4500,
      thumbnailVariant: 5,
      frameCode: "B015",
      directorId: minhAnh.id,
      schoolId: skda.id,
      crewId: skdaCrew.id,
    },
    {
      slug: "gio-mua-ha",
      title: "Gió Mùa Hạ",
      synopsis: "Hai người bạn thân đối mặt với ngã rẽ sau kỳ thi tốt nghiệp.",
      durationSeconds: 10 * 60 + 5,
      genre: "Chính kịch",
      releasedAt: new Date("2026-04-12"),
      viewCount: 950,
      thumbnailVariant: 1,
      frameCode: "B016",
      directorId: hoaiNam.id,
      schoolId: rmit.id,
      crewId: null,
    },
    {
      slug: "nhung-khung-hinh-lang-le",
      title: "Những Khung Hình Lặng Lẽ",
      synopsis: "Một nhiếp ảnh gia trẻ đi tìm câu chuyện đằng sau từng bức ảnh cũ.",
      durationSeconds: 18 * 60 + 45,
      genre: "Tài liệu",
      releasedAt: new Date("2026-05-02"),
      viewCount: 1420,
      thumbnailVariant: 3,
      frameCode: "B017",
      directorId: yenLinh.id,
      schoolId: skda.id,
      crewId: skdaCrew.id,
    },
  ];

  const createdFilms = await Promise.all(
    films.map((film) =>
      db.film.create({
        data: {
          ...film,
          status: "PUBLISHED",
          videoUrl: `https://videos.reelroom.dev/${film.slug}.mp4`,
        },
      })
    )
  );

  await db.comment.createMany({
    data: [
      { filmId: createdFilms[0].id, authorId: thaoVy.id, body: "Cảnh quay cuối đẹp quá!" },
      { filmId: createdFilms[3].id, authorId: baoChau.id, body: "Kịch bản chạm lắm." },
    ],
  });

  await db.like.createMany({
    data: [
      { filmId: createdFilms[0].id, userId: thaoVy.id },
      { filmId: createdFilms[0].id, userId: minhAnh.id },
      { filmId: createdFilms[3].id, userId: baoChau.id },
    ],
  });

  console.log(`Seeded ${schools.length} schools, ${directors.length} users, ${crews.length} crews, ${createdFilms.length} films.`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
