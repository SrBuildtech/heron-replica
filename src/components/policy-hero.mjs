export function policyHero(route) {
  return [
    `<policy-hero-wrap class="web-component">`,
      `<div class="policy-hero-wrap">`,
        route === "terms-and-conditions" ? `<section class="policy-hero">` :
          route === "privacy-policy" ? `<section class="policy-hero" policyuuid="f2fe4436-2654-4543-bf1e-07963e3f5f83">` :
          `<section class="policy-hero" policyuuid="804203eb-a3fe-42a6-9fda-2a073ab77517">`,
          `<div class="w-layout-blockcontainer container w-container">`,
            `<div class="policy-hero-head grid">`,
              route === "terms-and-conditions" ? `<div class="policy-hero-img" id="w-node-_6c5b400c-ce3b-470a-88c0-f4ad7019f205-02cc3bb6">` :
                route === "privacy-policy" ? `<div class="policy-hero-img" id="w-node-_6c5b400c-ce3b-470a-88c0-f4ad7019f205-02cc3bac">` :
                `<div class="policy-hero-img" id="w-node-_6c5b400c-ce3b-470a-88c0-f4ad7019f205-02cc3bb7">`,
                `<img alt="" class="img-basic img-abs img-cover object-center" loading="eager" src="/assets/6a4b5161f0d11f1602cc3c27.webp"/>`,
              `</div>`,
              route === "terms-and-conditions" ? `<div class="policy-hero-title-wrap" id="w-node-_4404a88e-1386-3571-7341-8b72d2a58f72-02cc3bb6">` :
                route === "privacy-policy" ? `<div class="policy-hero-title-wrap" id="w-node-_4404a88e-1386-3571-7341-8b72d2a58f72-02cc3bac">` :
                `<div class="policy-hero-title-wrap" id="w-node-_4404a88e-1386-3571-7341-8b72d2a58f72-02cc3bb7">`,
                `<div class="line line-vertical left top">`,
                `</div>`,
                `<div class="policy-hero-breakscrum">`,
                  `<div class="line line-horizital bot left right">`,
                  `</div>`,
                  `<div class="policy-hero-breakscrum-link">`,
                    `<a aria-current="" class="policy-hero-breakscrum-link-item w-inline-block" data-barba-prevent="self" href="/">`,
                      `<div class="txt txt-font-mono txt-14">home`,
                      `</div>`,
                    `</a>`,
                    `<div class="policy-hero-breakscrum-link-space">`,
                      `<div class="txt txt-font-mono txt-14">|`,
                      `</div>`,
                    `</div>`,
                    `<div class="policy-hero-breakscrum-link-item item-current">`,
                      route === "terms-and-conditions" ? `<div class="txt txt-font-mono txt-14">Terms &amp; Conditions` :
                        route === "privacy-policy" ? `<div class="txt txt-font-mono txt-14">Privacy Policy` :
                        `<div class="txt txt-font-mono txt-14">Cookie Policy`,
                      `</div>`,
                    `</div>`,
                  `</div>`,
                  `<div class="policy-hero-breakscrum-date">Design preview`,
                  `</div>`,
                `</div>`,
              `</div>`,
              `<div class="line line-horizital bot left right">`,
              `</div>`,
            `</div>`,
            `<div class="policy-hero-main grid">`,
              `<div class="sr-policy">`,
                `<div class="txt txt-font-mono txt-14">SR BUILD TECH / DRAFT`,
                `</div>`,
                route === "terms-and-conditions" ? `<h1 class="heading h2">Terms and Conditions` :
                  route === "privacy-policy" ? `<h1 class="heading h2">Privacy Policy` :
                  `<h1 class="heading h2">Cookie Policy`,
                `</h1>`,
                route === "terms-and-conditions" ? `<p class="txt txt-20">This is a design preview. The product examples, team profiles and prices are illustrative. Purchases and subscriptions are unavailable.` :
                  route === "privacy-policy" ? `<p class="txt txt-20">The contact and newsletter forms are disabled in this preview. No personal information is required to browse these pages.` :
                  `<p class="txt txt-20">Cookie and storage settings for the production site have yet to be confirmed.`,
                `</p>`,
                route === "terms-and-conditions" ? `<p class="txt txt-16">The final terms and conditions will be added after review.` :
                  route === "privacy-policy" ? `<p class="txt txt-16">The final privacy policy will be added after review.` :
                  `<p class="txt txt-16">The final cookie policy will be added after review.`,
                `</p>`,
              `</div>`,
            `</div>`,
          `</div>`,
        `</section>`,
      `</div>`,
    `</policy-hero-wrap>`,
  ].join('')
}
