import "./globals.css";

export const metadata = { title: "SEU CSE Resource Hub" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <header style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'12px 0'}}>
            <h1>SEU CSE Resource Hub</h1>
            <nav className="nav">
              <a href="/">Home</a>
              <a href="/semesters">Semesters</a>
              <a href="/ideas">Ideas</a>
              <a href="/contribute">Contribute</a>
              <a href="/admin/moderation">Moderation</a>
            </nav>
          </header>
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
