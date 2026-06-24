import { useNavigate } from "react-router";
import styles from "./statusPage.module.css";
import { Button } from "../Button/button";

export interface PageNotFoundProps {
  error: string;
}

export function PageNotFound({ error }: PageNotFoundProps) {
  const navigate = useNavigate();

  return (
    <div className={styles.statusPage}>
      <p className={styles.statusText}>{error}</p>
      <img src="https://tpsc.onlinetripura.in/images/page_lost.gif"></img>
      <Button className={styles.backButton} onClick={() => navigate("/books")}>
        <i className="fas fa-arrow-left"></i> Back to Library
      </Button>
    </div>
  );
}
