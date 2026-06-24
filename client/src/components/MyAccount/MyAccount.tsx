import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import styles from "./MyAccount.module.css";
import { Button } from "../Button/button";
import { authService } from "../../services/AuthService";
import clsx from "clsx";
import { AccontStats } from "./AccountStats";
import { AccountOverview } from "./AccountOverview";

const GO_BACK = "/books";

export function MyAccount() {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  const [activeTab, setActiveTab] = useState<"overview" | "stats">("overview");

  const joinedDate = useMemo(
    () =>
      new Date(user.createdAt).toLocaleDateString("en-GB", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    [user.createdAt],
  );

  return (
    <div className={styles.wrapper}>
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.header}>
            <Button
              className={styles.navigateButton}
              onClick={() => navigate(GO_BACK)}
            >
              <i className="fas fa-arrow-left" /> Back
            </Button>
            <h1 className={styles.title}>My Account</h1>
          </div>

          <div className={styles.body}>
            <div className={styles.sidePanel}>
              <div className={styles.avatarCircle}>
                <span className={styles.avatarLetter}>
                  {user.name[0].toUpperCase()}
                </span>
              </div>
              <h2 className={styles.username}>{user.name}</h2>
              <p className={styles.userEmail}>{user.email}</p>
              <div className={styles.joinedBadge}>
                <i className="fas fa-calendar-days" />
                <span>Joined {joinedDate}</span>
              </div>
            </div>

            <div className={styles.content}>
              <div className={styles.tabs}>
                <button
                  className={clsx(
                    styles.tab,
                    activeTab === "overview" ? styles.tabActive : "",
                  )}
                  onClick={() => setActiveTab("overview")}
                >
                  <i className="fas fa-circle-user" /> Overview
                </button>
                <button
                  className={clsx(
                    styles.tab,
                    activeTab === "stats" ? styles.tabActive : "",
                  )}
                  onClick={() => setActiveTab("stats")}
                >
                  <i className="fas fa-chart-simple" /> Stats
                </button>
              </div>

              {activeTab === "overview" && <AccountOverview />}

              {activeTab === "stats" && <AccontStats />}
            </div>
          </div>
        </div>
      </div>
      <footer className={styles.footer}>
        © {new Date().getFullYear()} My Book Library. All rights reserved.
      </footer>
    </div>
  );
}
