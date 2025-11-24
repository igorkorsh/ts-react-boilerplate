import FacebookIcon from "@/assets/facebook.svg?react";
import InstagramIcon from "@/assets/instagram.svg?react";
import LinkedInIcon from "@/assets/linkedin.svg?react";
import Logo from "@/assets/logo.svg?react";
import TwitterIcon from "@/assets/twitter.svg?react";
import YouTubeIcon from "@/assets/youtube.svg?react";
import { cn } from "@/lib/classnames";
import styles from "./Footer.module.scss";

interface SocialLink {
  url: string;
  label: string;
  icon: React.ReactNode;
}

const SOCIAL_LINKS: SocialLink[] = [
  { url: "https://www.facebook.com/Kaspersky", label: "Facebook", icon: <FacebookIcon /> },
  { url: "https://instagram.com/kasperskylab", label: "Instagram", icon: <InstagramIcon /> },
  { url: "https://linkedin.com/company/kaspersky", label: "LinkedIn", icon: <LinkedInIcon /> },
  { url: "https://twitter.com/kaspersky", label: "Twitter", icon: <TwitterIcon /> },
  { url: "https://youtube.com/Kaspersky", label: "YouTube", icon: <YouTubeIcon /> },
];

const FOOTER_LINKS = [
  { url: "https://www.kaspersky.com/web-privacy-policy", label: "Privacy Policy" },
  { url: "https://www.kaspersky.com/about/contact", label: "Contacts" },
];

export function Footer() {
  return (
    <footer className={styles.root}>
      <div className={cn("container", styles.container)}>
        <a href="https://www.kaspersky.com" className={styles.logo}>
          <Logo />
        </a>
        <div className={styles.social}>
          {SOCIAL_LINKS.map(({ url, label, icon }, index) => (
            <a
              key={index}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label={label}
            >
              {icon}
            </a>
          ))}
        </div>
        <ul className={styles.text}>
          <li>&copy; {new Date().getFullYear()} AO Kaspersky. All Rights Reserved.</li>
          {FOOTER_LINKS.map(({ url, label }, index) => (
            <li key={index}>
              <a href={url} target="_blank" className={styles.footerLink}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
