

import { useEffect, useState } from "react";
import styles from "./Header.module.css";
import { navigation } from "@/data/navigation";
import { FaInstagram, FaFacebookF } from "react-icons/fa";
import logo from "@/assets/images/logo/mobilpleielogo.png"

import { Link } from "react-router-dom"

export default function Header() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }


    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function closeMenu(): void {
    setMenuOpen(false);
  }

  return (
    <header className={styles.header} id="headerHome">

      <Link to="/" className={styles.logo} aria-label="Forsiden">
        <img
          src={logo}
          alt="Logo"
        />
      </Link>

      <nav className={styles.navigation} aria-label="Hovedmeny">
        <ul>
          {navigation.map((item) => (
            <li key={item.href}>
              <Link
                to={item.href}
                className={item.order ? styles.orderButton : ""}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.socialIcons}>
  <a
    href="https://www.instagram.com/mobilpleie/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
  >
    <FaInstagram />
  </a>

  <a
    href="https://www.facebook.com/p/Mobilpleie-61590897541221/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Facebook"
  >
    <FaFacebookF />
  </a>
</div>



      <button
        type="button"
        className={`${styles.hamburger} ${
          menuOpen ? styles.hamburgerActive : ""
        }`}
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={menuOpen ? "Lukk meny" : "Åpne meny"}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
      >
        <span />
        <span />
        <span />
      </button>

      <div
        className={`${styles.overlay} ${
          menuOpen ? styles.overlayActive : ""
        }`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <aside
        id="mobile-navigation"
        className={`${styles.sidebar} ${
          menuOpen ? styles.sidebarActive : ""
        }`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <nav aria-label="Mobilmeny">
          <ul>
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className={
                    item.order ? styles.orderButtonSidebar : ""
                  }
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

    </header>
  );
}
