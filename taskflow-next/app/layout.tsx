import type { Metadata } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import LogoutButton from "./components/LogoutButton";

export const metadata: Metadata = {
  title: "TaskFlow",
  description: "Plateforme de gestion de projets",
};

type SessionUser = {
  email: string;
  name: string;
  role: string;
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const session = cookieStore.get("session");
  const user: SessionUser | null = session ? JSON.parse(session.value) : null;

  return (
    <html lang="fr">
      <body>
        <header className="header">
          <div className="header-brand">
            <div>
              <h2 style={{ margin: 0 }}>TaskFlow</h2>
            </div>
            <span className="badge">Workspace</span>
          </div>

          <div className="header-actions">
            {user ? <span>{user.name}</span> : null}
            {user ? (
              <LogoutButton />
            ) : (
              <a href="/login" className="ghost-button">
                Login
              </a>
            )}
          </div>
        </header>

        <main>{children}</main>
      </body>
    </html>
  );
}
