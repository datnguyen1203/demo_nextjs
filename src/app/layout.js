import Link from "next/link";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <nav>
            <Link href="/">Trang chủ</Link> |
            <Link href="/about">Giới thiệu</Link> |
            <Link href="/post">Bài viết</Link>
          </nav>
        </header>
        {children}
        <footer>
          <p>Bản quyền © 2025</p>
        </footer>
      </body>
    </html>
  )
}