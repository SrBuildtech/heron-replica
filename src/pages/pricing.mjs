import { document } from '../components/document.mjs'
import { navigation } from '../components/navigation.mjs'
import { loader } from '../components/loader.mjs'
import { shell } from '../sections/pricing/shell.mjs'
import { cta } from '../components/cta.mjs'
import { footer } from '../components/footer.mjs'
import { scripts } from '../components/scripts.mjs'
import { productFaq } from '../sections/pricing/product-faq.mjs'
import { pricingHero } from '../sections/pricing/pricing-hero.mjs'

export default [
  document,
  navigation,
  loader,
  shell,
  pricingHero,
  productFaq,
  cta,
  footer,
  scripts,
]
