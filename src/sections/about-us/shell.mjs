export function shell(route) {
  return [
    `<div class="main-inner lenis" data-barba="container" data-barba-namespace="about">`,
      `<div class="about-css css-embed w-embed">`,
        `<style>
  /* .about-team-item-img-item:nth-child(2) {
  clip-path: inset(100% 0 0 0);
  will-change: clip-path;
  transition: clip-path .3s ease;
}
.about-team-item-img-wrap.hover:hover .about-team-item-img-item:nth-child(2) {
	clip-path: inset(0% 0 0 0);
} */
  .about-team-item-info-ic svg path,
  .about-team-popup-linkin svg path {
    transition: all 0.4s ease;
  }
  .about-team-item-img-wrap:hover .about-team-item-plus-item {
    transform: scale(1);
    opacity: 1;
  }
  /* .about-team-item:hover .about-team-item-info-title , .about-team-item:hover .about-team-item-info-sub, .about-team-item:hover .about-team-item-info-ic {
  color: white;
} */
  .about-team-popup-desc-txt *:last-child {
    margin-bottom: 0;
  }

  .about-team-popup.active .about-team-popup-content {
    transform: translateX(0);
  }
  /* .about-job-item:after {
	content: '';
  position: absolute;
  inset: 0;
  z-index: 0;
  background-image: var(--bg-grid);
  background-size: 6.4rem 6.4rem;
  background-position: center center;
  opacity: 0;
  transition: opacity .4s ease;
  pointer-events: none;
} */

  .about-job-item-inner {
    transition: grid-template-rows 0.4s ease;
  }
  .about-hero-item svg path:first-child {
    opacity: 0;
  }
  .about-team-popup-content::-webkit-scrollbar,
  .about-team-popup-content::-webkit-scrollbar-track {
    width: .4rem;
  }
  .about-team-popup-content::-webkit-scrollbar-track {
    border: solid .2rem transparent;
  }
  .about-team-popup-content::-webkit-scrollbar-thumb {
    box-shadow: inset 0 0 1rem 1rem var(--content--primary);
    transition: all .4s;
    border: solid .2rem var(--content--primary);
  }
  .about-team-popup-content::-webkit-scrollbar-thumb:hover {
    box-shadow: inset 0 0 1rem 1rem var(--content--primary);
  }
  .about-team-popup-content::-webkit-scrollbar-corner {
    background-color: transparent;
  }
  .about-intro-title .heading {
    @media screen and (min-aspect-ratio: 1600 / 800) {
      @media screen and (min-width: 992px) {
        font-size: 6.5454545455vh;
      }
    }
  }
  @media (hover: hover) and (min-width: 992px) {
    .about-team-item:hover .about-team-item-inner-top {
      clip-path: inset(0 0 0 0);
    }
    .about-job-item:hover .about-job-item-info-wrap {
      margin-bottom: 0;
    }
  }

  @media only screen and (min-width: 992px) {
    .about-job-head > .line,
    .about-story-img-wrap > .line.line-horizital,
    .about-inves-content .line-horizital {
      display: none;
    }
  }
  @media only screen and (max-width: 992px) {
    .about-job-item:after {
      opacity: 1;
    }
  }
  @media only screen and (min-width: 768px) {
    .about-story-sub-item > .line.line-horizital {
      display: none;
    }
  }
  @media (max-width: 767px) {
    .about-inves-title br {
      display: none;
    }
  }
</style>`,
      `</div>`,
      `<div class="main-content">`,
  ].join('')
}
