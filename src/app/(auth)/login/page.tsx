import Link from "next/link";

export default function LoginPage() {
  return (
    <form
      className="card"
      style={{ padding: 24, display: "flex", flexDirection: "column", gap: 12, width: 340 }}
    >
      <h2 style={{ margin: 0, fontSize: 15 }}>Đăng nhập</h2>
      <input className="search" style={{ width: "100%" }} placeholder="Email" type="email" />
      <input className="search" style={{ width: "100%" }} placeholder="Mật khẩu" type="password" />
      <button type="submit" className="btn-primary">
        Đăng nhập
      </button>
      <p className="card-meta">
        Chưa có tài khoản?{" "}
        <Link href="/register" style={{ color: "var(--amber)" }}>
          Đăng ký
        </Link>
      </p>
    </form>
  );
}
