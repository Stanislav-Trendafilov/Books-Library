import { Link } from "react-router";
import styles from "./pageSidebar.module.css";
import { authService, type User } from "../../services/AuthService";
import clsx from "clsx";

interface SideBarProps {
  user?: User;
}

export function PageSidebar({ user }: SideBarProps) {
  return (
    <nav className={styles.sidebar}>
      <div className={styles.sidebarHeader}>
        <i
          className={clsx("fas fa-book-open fa-solid", styles.sidebarLogoIcon)}
        ></i>
        <span className={styles.sidebarLogoText}>My Library</span>
      </div>
      <div className={styles.sidebarNav}>
        {user?.email ? (
          <h2 className={clsx(styles.navItem, styles.welcomeText)}>
            Hi, {user.name.split(" ")[0]}! 👋
          </h2>
        ) : (
          ""
        )}
        {!user ? (
          <Link to="/login" className={styles.navItem}>
            <i className="fa-solid fa-arrow-right-to-bracket"></i>
            <span>Log In</span>
          </Link>
        ) : (
          <Link
            onClick={() => authService.logout()}
            to="/login"
            className={styles.navItem}
          >
            <i className="fa-solid fa-arrow-right-from-bracket"></i>
            <span>Log Out</span>
          </Link>
        )}
        <Link to="/" className={styles.navItem}>
          <i className="fas fa-house"></i>
          <span>Home Page</span>
        </Link>
        {user && (
          <>
            <Link to="/myAccount" className={styles.navItem}>
              <i className="fas fa-user"></i>
              <span>My Account</span>
            </Link>
            <Link to="/myBooks" className={styles.navItem}>
              <i className="fas fa-book"></i>
              <span>My Books</span>
            </Link>
          </>
        )}
        {/* <Link to="#" className={styles.navItem}>
          <i className="fas fa-cart-shopping"></i>
          <span>Cart</span>
        </Link> */}
        <Link to="/settings" className={styles.navItem}>
          <i className="fas fa-gear"></i>
          <span>Settings</span>
        </Link>
      </div>
      <div className={styles.sidebarFooter}>
        <Link to="https://asteasolutions.com/" className={styles.navItem}>
          <i className="fas fa-right-from-bracket"></i>
          <span>Exit</span>
        </Link>
      </div>
    </nav>
  );
}
