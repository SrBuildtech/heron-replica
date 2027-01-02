import { document } from '../components/document.mjs'
import { navigation } from '../components/navigation.mjs'
import { loader } from '../components/loader.mjs'
import { shell } from '../sections/chat-widget/shell.mjs'
import { cta } from '../components/cta.mjs'
import { footer } from '../components/footer.mjs'
import { scripts } from '../components/scripts.mjs'
import { productHero } from '../sections/chat-widget/product-hero.mjs'
import { productKey } from '../components/product-key.mjs'
import { productHow } from '../sections/chat-widget/product-how.mjs'
import { productFaq } from '../sections/chat-widget/product-faq.mjs'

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
