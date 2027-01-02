import { document } from '../components/document.mjs'
import { navigation } from '../components/navigation.mjs'
import { loader } from '../components/loader.mjs'
import { shell } from '../sections/dashboard/shell.mjs'
import { cta } from '../components/cta.mjs'
import { footer } from '../components/footer.mjs'
import { scripts } from '../components/scripts.mjs'
import { productHero } from '../sections/dashboard/product-hero.mjs'
import { productKey } from '../components/product-key.mjs'
import { productHow } from '../sections/dashboard/product-how.mjs'
import { productFaq } from '../sections/dashboard/product-faq.mjs'

export default [
  document,
  navigation,
  loader,
  shell,
  productHero,
  productKey,
  productHow,
  productFaq,
  cta,
  footer,
  scripts,
]
