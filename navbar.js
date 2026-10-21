export class NavbarComponent extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="navbar">
        <a href="#" class="logo">
          <img src="./assets/louie-logo-brown.png">
        </a>
        <button class="burger">&#9776;</button>
        <div class="nav-links">
          <a href="/index.html"><h2>Projects</h2></a>
          <a href="/teaching.html"><h2>Teaching</h2></a>
          <a href="/about.html"><h2>About</h2></a>
        </div>
      </div>
    `;

    const burger = this.querySelector('.burger');
    const links = this.querySelector('.nav-links');

    burger.onclick = () => links.classList.toggle('show');
  }
}

customElements.define('nav-bar', NavbarComponent);