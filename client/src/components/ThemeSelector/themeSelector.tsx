import { useEffect, useState } from "react";
import { RadioGroup } from "../RadioGroup";
import styles from "./themeSelector.module.css";

const themes = [
  { label: "Basic", value: "basic" },
  { label: "Dark", value: "dark" },
  { label: "Blue", value: "blue" },
];

export function ThemeSelector() {
  const currentYear = new Date().getFullYear();
  const [theme, setTheme] = useState(() => {
    //if no theme is selected at the start, use basic theme
    return localStorage.getItem("theme") || themes[0].value;
  });

  useEffect(() => {
    document.body.classList.remove(...themes.map((theme) => theme.value));
    document.body.classList.add(theme);

    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.page}>
        <div>
          <h1>CHOOSE THEME:</h1>
        </div>
        <RadioGroup
          name="theme"
          value={theme}
          onChange={setTheme}
          options={themes}
        />
      </div>
      <footer className={styles.footer}>
        © {currentYear} My Book Library. All rights reserved.
      </footer>
    </div>
  );
}
