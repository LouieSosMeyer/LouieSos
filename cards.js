
export class FlipCard extends HTMLElement {
  connectedCallback() {
    const frontTitle = this.getAttribute('front-title') || '';
    const frontImg = this.getAttribute('front-img') || '';
    const frontVideo = this.getAttribute('front-video') || '';
    const backText = this.getAttribute('back-text') || '';

    this.innerHTML = `
      <div class="card">
        <div class="card-inner">
          <div class="card-front">
            <h3>${frontTitle}</h3>
            ${frontImg ? `<img src="${frontImg}" alt="${frontTitle}">` : ''}
            ${frontVideo ? `<video src="${frontVideo}" playsinline autoplay loop type="video/mp4"></video >` : ''}
          </div>
          <div class="card-back">
            <h3>${backText}</h3>
          </div>
        </div>
      </div>
    `;
 // 1. Select the inner card container
    const cardInner = this.querySelector('.card-inner');

    // 2. Toggle the 'flipped' class on click
    this.addEventListener('click', () => {
      cardInner.classList.toggle('flipped');
    });
  }
}

// Register the custom element once right inside the file safely
if (!customElements.get('flip-card')) {
  customElements.define('flip-card', FlipCard);
}