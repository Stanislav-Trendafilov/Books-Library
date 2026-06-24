import { useMemo, useState } from "react";
import { authService } from "../../services/AuthService";
import styles from "./MyAccount.module.css";
import { Button } from "../Button/button";
import clsx from "clsx";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AccountOverview() {
  const user = authService.getCurrentUser();

  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState(false);
  const [formData, setFormData] = useState({
    id: user.id,
    name: user.name,
    email: user.email,
  });

  const handleSave = async () => {
    if (!EMAIL_REGEX.test(formData.email)) {
      alert("Please enter a valid email");
      return;
    }
    try {
      await authService.updateProfile(formData);
      setError(false);
      setIsEditing(false);
    } catch (error) {
      setError(true);
      console.error("Failed to update profile", error);
    }
  };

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
    <>
      <div className={styles.details}>
        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>
            <i className="fas fa-user" /> Name
          </span>
          {isEditing ? (
            <input
              type="text"
              className={styles.editInput}
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="Write your new name.."
            ></input>
          ) : (
            <span className={styles.detailValue}>{user.name}</span>
          )}
        </div>
        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>
            <i className="fas fa-envelope" /> Email
          </span>
          {isEditing ? (
            <input
              type="email"
              className={styles.editInput}
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder="Write your email.."
            ></input>
          ) : (
            <span className={styles.detailValue}>{user.email}</span>
          )}
        </div>
        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>
            <i className="fas fa-calendar-plus" /> Member since
          </span>
          <span className={styles.detailValue}>{joinedDate}</span>
        </div>
      </div>

      {error && (
        <p style={{ color: "red", margin: 0, padding: 0 }}>
          Invalid data input
        </p>
      )}
      
      {isEditing ? (
        <div className={styles.tabs} style={{ marginTop: "1.3rem" }}>
          <Button onClick={handleSave}>
            <i className={clsx("fas fa-save")} /> Save Changes
          </Button>
          <Button
            onClick={() => {
              setIsEditing(false);
              setError(false);
            }}
          >
            <i className={clsx("fas fa-arrow-rotate-left")} /> Stop Editing
          </Button>
        </div>
      ) : (
        <Button onClick={() => setIsEditing(true)}>
          <i className="fas fa-edit" /> Edit Profile
        </Button>
      )}
    </>
  );
}
