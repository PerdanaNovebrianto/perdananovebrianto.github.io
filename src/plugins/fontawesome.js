import { config, library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faBriefcase,
  faChevronDown,
  faCircleCheck,
  faEnvelope,
  faGraduationCap,
  faStar,
  faTerminal,
} from '@fortawesome/free-solid-svg-icons'
import {
  faGithub,
  faLinkedin,
} from '@fortawesome/free-brands-svg-icons'

config.autoAddCss = false

library.add(
  faBriefcase,
  faChevronDown,
  faCircleCheck,
  faEnvelope,
  faGraduationCap,
  faStar,
  faTerminal,
  faGithub,
  faLinkedin,
)

export { FontAwesomeIcon }
