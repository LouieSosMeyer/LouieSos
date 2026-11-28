export class NavbarComponent extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="navbar">
        <a href="./index.html" class="logo">
          <img src="./assets/louie-logo-brown.png">
        </a>
        <button class="burger" style="font-size: 3rem;">&#9776;</button>
        <div class="nav-links">
          <a href="./index.html"><h2>Projects</h2></a>
          <a href="./teaching.html"><h2>Teaching</h2></a>
          <a href="./writing.html"><h2>Writing</h2></a>
          <a href="./about.html"><h2>About</h2></a>
        </div>
      </div>
    `;
    
    const burger = this.querySelector('.burger');
    const links = this.querySelector('.nav-links');
    const navAnchors = this.querySelectorAll('.nav-links a');

    burger.onclick = () => links.classList.toggle('show');

    // Get current path and normalize root paths
    let currentPath = window.location.pathname;
    if (currentPath === '/' || currentPath === '') {
      currentPath = '/index.html';
    }

    // Highlight matching link
    navAnchors.forEach(a => {
      const href = a.getAttribute('href');
      if (href === currentPath) {
        a.classList.add('active');
      }
    });
  }
}

customElements.define('nav-bar', NavbarComponent);