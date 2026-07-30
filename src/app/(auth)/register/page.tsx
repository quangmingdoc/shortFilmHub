import Link from "next/link";

export default function RegisterPage() {
  return (
    <form
      className="card"
      style={{ padding: 24, display: "flex", flexDirection: "column", gap: 12, width: 340 }}
    >
      <h2 style={{ margin: 0, fontSize: 15 }}>Tạo tài khoản</h2>
      <input className="search" style={{ width: "100%" }} placeholder="Họ tên" />
      <input className="search" style={{ width: "100%" }} placeholder="Email" type="email" />
      <input className="search" style={{ width: "100%" }} placeholder="Mật khẩu" type="password" />
      <button type="submit" className="btn-primary">
        Đăng ký
      </button>
      <p className="card-meta">
        Đã có tài khoản?{" "}
        <Link href="/login" style={{ color: "var(--amber)" }}>
          Đăng nhập
        </Link>
      </p>
    </form>
  );
}
