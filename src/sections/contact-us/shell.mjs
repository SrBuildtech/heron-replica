export function shell(route) {
  return [
    `<div class="main-inner lenis" data-barba="container" data-barba-namespace="contact">`,
      `<div class="contact-css css-embed w-embed">`,
        `<style>
  .contact-hero-form-line-wrap .line-brand {
    z-index: 4;
    transform: translateX(-100%);
    transition: transform 0.4s ease;
  }
  .contact-hero-form-input-group:hover .line-brand,
  .contact-hero-form-input-group.active .line-brand,
  .contact-hero-form-input-group.error .line-brand {
    transform: translateX(0);
  }
  .contact-hero-form-input-group:hover .contact-hero-form-label {
    color: var(--content--primary);
  }
  .contact-hero-form-input-group.active:hover .contact-hero-form-label {
    color: var(--content--disable);
  }
  .contact-hero-form-input-group.active .contact-hero-form-label,
  .contact-hero-form-input:focus + .contact-hero-form-label {
    top: 1rem;
    transform: translateY(0) scale(0.6666666667);
  }
  .contact-hero-form-input-group.error .contact-hero-form-error {
    opacity: 1;
  }
  .contact-hero-form-input-submit .btn-fill {
    padding-left: 3.2rem;
  }
  .contact-hero-form-input-submit .btn-fill .btn-fill-icon,
  .contact-hero-form-input-submit .btn-fill .btn-fill-label {
    transition: color 0.3s ease;
  }
  .contact-hero-form-input-submit.disable .btn-fill .btn-fill-icon,
  .contact-hero-form-input-submit.disable .btn-fill .btn-fill-label {
    color: var(--content--disable);
  }
  .contact-hero-form-input-submit .btn-fill .txt {
    font-family: inherit !important;
    font-size: 2.4rem;
    line-height: 1.1;
    letter-spacing: -0.02em;
    text-transform: uppercase;
    margin-top: 0;
    margin-bottom: 0;
    font-weight: 700;
  }
  @media only screen and (max-width: 991px) {
    .contact-hero-form-input-group.active .contact-hero-form-label,
    .contact-hero-form-input:focus + .contact-hero-form-label {
      top: 0.8rem;
    }
  }
  @media only screen and (max-width: 767px) {
    .contact-hero-info-item .line-vertical,
    .contact-hero-form-input-group .line-vertical {
      display: none;
    }
    .contact-hero-form-input-group.active .contact-hero-form-label,
    .contact-hero-form-input:focus + .contact-hero-form-label {
      top: 0.6rem;
    }
    .contact-hero-form-input-submit .btn-fill {
      padding-left: 1.6rem;
    }
    .contact-hero-form-input-submit .btn-fill .txt {
      font-size: 1.8rem;
      line-height: 1.1em;
    }
  }
</style>`,
      `</div>`,
      `<div class="main-content">`,
  ].join('')
}
