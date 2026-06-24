import { useState } from "react";
import styles from "./loginPage.module.css";
import { authService } from "../../services/AuthService";
import { Link, useNavigate } from "react-router";
import clsx from "clsx";

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const navigate = useNavigate();

  return (
    <div className={styles.wrapper}>
      <div className={styles.page}>
        <div className={styles.splitForm}>
          <div className={styles.imageSide}>
            <h2>Welcome Back!</h2>
            <p>Enter your details to access your account</p>
          </div>
          <div className={styles.formSide}>
            <h2>Sign In</h2>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                try {
                  await authService.login({ email, password });
                  navigate("/myAccount");
                } catch {
                  setError(true);
                }
              }}
            >
              <input
                type="email"
                placeholder="Email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                type="password"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              {error && (
                <span style={{ color: "var(--error-color)" }}>
                  Invalid email or password.
                </span>
              )}

              <button
                className={clsx((!email || !password) && styles.disabled)}
                type="submit"
                color={"primary"}
              >
                Login
              </button>
            </form>
            <div className={styles.dividerWrap}>
              <div className={styles.dividerLine} />
              <span className={styles.dividerText}>
                Still don't have an account
              </span>
              <div className={styles.dividerLine} />
            </div>
            <Link to="/register" className={styles.registerButton}>
              Register
            </Link>
          </div>
        </div>
      </div>
      <footer className={styles.footer}>
        © {new Date().getFullYear()} My Book Library. All rights reserved.
      </footer>
    </div>
  );
}
