import { document } from '../components/document.mjs'
import { navigation } from '../components/navigation.mjs'
import { loader } from '../components/loader.mjs'
import { shell } from '../sections/about-us/shell.mjs'
import { aboutHero } from '../sections/about-us/about-hero.mjs'
import { aboutStory } from '../sections/about-us/about-story.mjs'
import { aboutTeam } from '../sections/about-us/about-team.mjs'
import { aboutInves } from '../sections/about-us/about-inves.mjs'
import { cta } from '../components/cta.mjs'
import { footer } from '../components/footer.mjs'
import { teamPopup } from '../sections/about-us/team-popup.mjs'
import { scripts } from '../components/scripts.mjs'

export default [
  document,
  navigation,
  loader,
  shell,
  aboutHero,
  aboutStory,
  aboutTeam,
  aboutInves,
  cta,
  footer,
  teamPopup,
  scripts,
]
