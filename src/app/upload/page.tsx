import { AppShell } from "@/components/layout/app-shell";

export default function UploadPage() {
  return (
    <AppShell>
      <section>
        <div className="section-head">
          <div className="section-title">
            <h2>NỘP PHIM CỦA BẠN</h2>
          </div>
        </div>
        <form
          className="card"
          style={{ padding: 24, display: "flex", flexDirection: "column", gap: 12, maxWidth: 520 }}
        >
          <input className="search" style={{ width: "100%" }} placeholder="Tên phim" />
          <input className="search" style={{ width: "100%" }} placeholder="Đạo diễn" />
          <input className="search" style={{ width: "100%" }} placeholder="Trường / Ê-kíp" />
          <input className="search" style={{ width: "100%" }} type="file" accept="video/*" />
          <button type="submit" className="btn-primary" style={{ alignSelf: "flex-start" }}>
            Gửi phim để duyệt
          </button>
        </form>
      </section>
    </AppShell>
  );
}
