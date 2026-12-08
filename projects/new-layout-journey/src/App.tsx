import { PhoneFrame } from './PhoneFrame'
import { ProjectBuilder } from './screens/ProjectBuilder'
import { useCssVariables } from './variables/useCssVariables'

export function App() {
  useCssVariables()
  return (
    <PhoneFrame>
      <ProjectBuilder />
    </PhoneFrame>
  )
}
