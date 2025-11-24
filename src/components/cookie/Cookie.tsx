import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { cn } from "@/lib/classnames";
import styles from "./Cookie.module.scss";

export function Cookie() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    Cookies.get("kl.c.p") === "true" ? setIsVisible(false) : setIsVisible(true);
  }, []);

  const handleButtonClick = () => {
    Cookies.set("kl.c.p", "true", { expires: 7 });
    setIsVisible(false);
  };

  return (
    isVisible && (
      <section className={styles.root}>
        <div className={cn("container", styles.container)}>
          <p className={styles.text}>
            We use cookies to make your experience of our websites better. By using and further
            navigating this website you accept this. Detailed information about the use of cookies
            on this website is available by clicking on{" "}
            <a
              href="https://www.kaspersky.com/third-party-tracking"
              target="_blank"
              className={styles.link}
            >
              more information
            </a>
            .
          </p>
          <button className={styles.button} onClick={handleButtonClick}>
            Accept and close
          </button>
        </div>
      </section>
    )
  );
}
