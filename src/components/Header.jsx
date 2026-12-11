function Header({ activeMode }) {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Mapa Cultural ROO — início">
        <img className="brand-symbol" src="/brasao-rondonopolis.svg" alt="" aria-hidden="true" />
        <span className="brand-name">Mapa Cultural <b>ROO</b></span>
      </a>
      <nav className="main-nav" aria-label="Navegação principal">
        <a className="nav-current" href="#explorar">Explorar</a>
        <a href="#pontos-de-interesse">Pontos de interesse</a>
        {activeMode === "culture" && <a href="#memoria">Memória local</a>}
        <a href="#sobre">Sobre o projeto</a>
      </nav>
      <a className="header-cta" href="#explorar">Ver mapa <span aria-hidden="true">↗</span></a>
    </header>
  )
}

export default Header
