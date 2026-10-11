import './../styles/Header.css';
import navigation from '../data/navigation';



function Header() {
  return (
    <header id="headerHome" className="site-header">
      

      <div className="header-container">
        
        <a className="header-logo" href="/" aria-label="Mobilpleie – forsiden">
          <img src="/images/logo/mobilpleielogo.png" alt="Mobilpleie" />
        </a>

        <nav className="header-navigation" aria-label="Hovedmeny">
          <ul>
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={item.order ? 'orderButton' : undefined}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-socials" aria-label="Sosiale medier">
          {/* Bytt ut URL-ene med Mobilpleies faktiske profiler. */}
          <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><img className='social-icons' src="/images/icons/instagram.png"></img></a>
          <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><img className='social-icons' src="/images/icons/facebook-app-symbol.png"></img></a>
        </div>

        <label className="hamburger-menu" aria-label="Åpne eller lukk mobilmenyen">
          <input type="checkbox" aria-label="Vis mobilmeny" aria-controls="mobile-navigation" />
        </label>
      </div>

      <aside className="sidebar" id="mobile-navigation">
        <nav aria-label="Mobilmeny">
          <ul>
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={item.order ? 'orderButtonSidebar' : undefined}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="sidebar-socials">
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer"><img className='social-icons' src="/images/icons/instagram.png"></img></a>
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer"><img className='social-icons' src="/images/icons/facebook-app-symbol.png"></img></a>
          </div>
        </nav>
      </aside>
      <label className="sidenav_overlay" aria-hidden="true" />

      
    </header>
  );
}

export default Header;
