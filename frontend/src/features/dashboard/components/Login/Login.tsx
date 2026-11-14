
import { useState, type FormEvent } from "react";
import styles from "./login.module.css";

export type OrderResponse = {
  id: number;
  [key: string]: unknown;
};

type AdminLoginProps = {
  onLogin: (
    credentials: string,
    orders: OrderResponse[]
  ) => void;
};

export default function AdminLogin({ onLogin }: AdminLoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setLoading(true);

    const credentials = btoa(`${username}:${password}`);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/orders`,
        {
          method: "GET",
          headers: {
            Authorization: `Basic ${credentials}`,
          },
        }
      );

      if (response.status === 401 || response.status === 403) {
        setError("Feil brukernavn eller passord.");
        return;
      }

      if (!response.ok) {
        setError("Noe gikk galt. Prøv igjen.");
        return;
      }

      const orders: OrderResponse[] = await response.json();

      onLogin(credentials, orders);

    } catch (err) {
      console.error("Innloggingsfeil:", err);
      setError("Kunne ikke kontakte serveren.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className={styles.adminLoginPage}>
      <div className={styles.adminLoginCard}>

        <img
          src={`${import.meta.env.BASE_URL}images/logo/logo-gjennomsiktig.png`}
          alt="Mobilpleie"
          className={styles.adminLoginLogo}
        />

        <h1>Admin</h1>

        

        <form onSubmit={handleLogin}>

          <div className={styles.adminLoginField}>
            <label htmlFor="username">Brukernavn</label>

            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Brukernavn"
              autoComplete="username"
              required
            />
          </div>

          <div className={styles.adminLoginField}>
            <label htmlFor="password">Passord</label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Passord"
              autoComplete="current-password"
              required
            />
          </div>

          {error && (
            <p className={styles.adminLoginError} role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className={styles.adminLoginButton}
            disabled={loading}
          >
            {loading ? "Logger inn..." : "Logg inn"}
          </button>

        </form>

        <p className={styles.adminLoginFooter}>
          Mobilpleie administrasjon
        </p>

      </div>
    </main>
  );
}
