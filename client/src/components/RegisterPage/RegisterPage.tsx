import { useState } from "react";
import styles from "./../LoginPage/loginPage.module.css";
import { authService } from "../../services/AuthService";
import { useNavigate } from "react-router";
import clsx from "clsx";

export function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState(false);

  const navigate = useNavigate();

  return (
    <div className={styles.wrapper}>
      <div className={styles.page}>
        <div className={styles.splitForm}>
          <div className={styles.imageSide}>
            <h2>Welcome TO Book Library!</h2>
            <p>Register in the system</p>
          </div>
          <div className={styles.formSide}>
            <h2>Register</h2>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                try {
                  await authService.register({ name, email, password });
                  navigate("/myAccount");
                } catch {
                  setError(true);
                }
              }}
            >
              <input
                type="text"
                placeholder="Name"
                required
                value={name}
                autoComplete="name"
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type="email"
                placeholder="Email"
                required
                value={email}
                autoComplete="email"
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                type="password"
                placeholder="Password"
                required
                value={password}
                autoComplete="new-password"
                onChange={(e) => setPassword(e.target.value)}
              />

              {error && (
                <span style={{ color: "var(--error-color)" }}>
                  Invalid input.
                </span>
              )}

              <button
                className={clsx(
                  (!name || !email || !password) && styles.disabled,
                )}
                type="submit"
                color={"primary"}
              >
                Register
              </button>
            </form>
          </div>
        </div>
      </div>
      <footer className={styles.footer}>
        © {new Date().getFullYear()} My Book Library. All rights reserved.
      </footer>
    </div>
  );
}
