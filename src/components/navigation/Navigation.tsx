import { useState } from "react";
import Logo from "@/assets/logo.svg?react";
import { cn } from "@/lib/classnames";
import styles from "./Navigation.module.scss";

const MENU_LINKS = [
  { url: "#", label: "Menu item #1" },
  { url: "#", label: "Menu item #2" },
  { url: "#", label: "Menu item #3" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={styles.root}>
      <div className={cn("container", styles.container)}>
        <button
          className={cn("button", styles.burger)}
          data-open={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          {Array.from({ length: 3 }).map((_, index) => (
            <span key={index} aria-hidden="true"></span>
          ))}
        </button>
        <a href="https://www.kaspersky.com" className={styles.logo}>
          <Logo />
        </a>
        <ul role="menu" className={styles.menu} data-open={isOpen}>
          {MENU_LINKS.map(({ url, label }, index) => (
            <li key={index}>
              <a href={url} role="menuitem" className={styles.menuLink} data-om-cta={label}>
                {label}
              </a>
            </li>
          ))}
          <div className={styles.menuButtonWrapper}>
            <a href="#" className={styles.menuButton} data-om-cta="Menu button">
              Menu button
            </a>
          </div>
        </ul>
      </div>
    </nav>
  );
}
