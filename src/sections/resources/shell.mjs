export function shell(route) {
  return [
    `<div class="main-inner lenis" data-barba="container" data-barba-namespace="resource">`,
      `<div class="resource-css css-embed w-embed">`,
        `<style>
  .resource-hero-item-img-inner:hover img {
    transform: scale(1.1);
  }
  .resource-hero-item-img-inner img {
    transition: 0.5s ease transform;
  }
  .resource-hero-search-input::placeholder {
    color: var(--content--disable);
  }
  .resource-hero-item:hover .resource-hero-item-date, .resource-hero-item:hover .resource-hero-item-sub {
    color: var(--content--disable);
  }
  .resource-hero-item:hover .resource-hero-item-title {
    color: var(--content--white);
  }
  .resource-hero-item:hover .resource-hero-item-img {
    padding: 3.2rem;
  }
  .resource-hero-item:hover .resource-hero-item-img-plus-item {
    transform: scale(1);
  }
  .resource-hero-item:hover .resource-hero-item-bg {
    clip-path: inset(0 0 0 0);
  }
  .resource-hero-filter-item.active .resource-hero-filter-item-val {
    color: var(--content--brand);
  }
</style>`,
      `</div>`,
      `<div class="main-content">`,
  ].join('')
}
