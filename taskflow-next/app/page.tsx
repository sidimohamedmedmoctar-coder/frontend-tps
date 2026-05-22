import Link from "next/link";

export default function HomePage() {
  return (
    <div className="shell">
      <section className="card hero">
        <span className="badge" style={{ width: "fit-content", color: "#1b8c3e" }}>
          Gestion de projets
        </span>
        <h1>Pilotez vos projets avec une vue claire, rapide et elegante.</h1>
        <p className="muted">
          Organisez vos initiatives, suivez vos priorites et gardez votre equipe
          alignee autour des projets qui comptent le plus.
        </p>

        <div className="form-row">
          <Link href="/login" className="button">
            Se connecter
          </Link>
          <Link href="/dashboard" className="ghost-button">
            Explorer les projets
          </Link>
        </div>
      </section>
    </div>
  );
}
