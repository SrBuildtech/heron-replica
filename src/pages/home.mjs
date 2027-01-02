import { document } from '../components/document.mjs'
import { navigation } from '../components/navigation.mjs'
import { loader } from '../components/loader.mjs'
import { shell } from '../sections/home/shell.mjs'
import { cta } from '../components/cta.mjs'
import { footer } from '../components/footer.mjs'
import { scripts } from '../components/scripts.mjs'
import { homeHero } from '../sections/home/home-hero.mjs'
import { homeIntro } from '../sections/home/home-intro.mjs'
import { homeProblem } from '../sections/home/home-problem.mjs'
import { homeMap } from '../sections/home/home-map.mjs'
import { homePlatform } from '../sections/home/home-platform.mjs'
import { homeWhy } from '../sections/home/home-why.mjs'
import { homeUsecase } from '../sections/home/home-usecase.mjs'

export default [
  document,
  navigation,
  loader,
  shell,
  homeHero,
  homeIntro,
  homeProblem,
  homeMap,
  homePlatform,
  homeWhy,
  homeUsecase,
  cta,
  footer,
  scripts,
]
