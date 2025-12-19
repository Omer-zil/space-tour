export function Header() {
  return `
<header class="primary-header">
  <div class="logo">
    <img src="assets/shared/logo.svg" alt="logo" />
  </div>

  <button class="mobile-nav-toggle" aria-label="Toggle navigation">
    <img
      src="assets/shared/icon-hamburger.svg"
      alt="menu"
      class="icon-hamburger"
    />
    <img
      src="assets/shared/icon-close.svg"
      alt="close"
      class="icon-close"
      hidden
    />
  </button>

  <nav class="primary-navigation" data-visible="false">
    <a href="index.html">00 Home</a>
    <a href="destination-mars.html">01 Destination</a>
    <a href="crew-commander.html">02 Crew</a>
    <a href="technology-capsule.html">03 Technology</a>
  </nav>
</header>

  `;
}

