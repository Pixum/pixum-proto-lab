import { useState } from 'react'
import { PhoneFrame } from './PhoneFrame'
import { Index } from './screens/Index/Index'
import { Journey2 } from './screens/journey2/Journey2'
import { Journey3 } from './screens/journey3/Journey3'
import { DesignTemplates } from './screens/journey/DesignTemplates/DesignTemplates'
import { Embossing } from './screens/journey/Embossing/Embossing'
import { Photopicker } from './screens/journey/Photopicker/Photopicker'
import { ProjectBuilder } from './screens/ProjectBuilder'
import { useCssVariables } from './variables/useCssVariables'

type Step = 'index' | 'designs' | 'embossing' | 'photos' | 'builder' | 'journey2' | 'journey3'

export function App() {
  useCssVariables()
  const [step, setStep] = useState<Step>('index')
  return (
    <PhoneFrame>
      {step === 'index' && <Index onStart={(variant) => setStep(variant === 1 ? 'designs' : variant === 2 ? 'journey2' : 'journey3')} />}
      {step === 'journey2' && <Journey2 onExit={() => setStep('index')} />}
      {step === 'journey3' && <Journey3 onExit={() => setStep('index')} />}
      {step === 'designs' && <DesignTemplates onBack={() => setStep('index')} onNext={() => setStep('embossing')} />}
      {step === 'embossing' && <Embossing onBack={() => setStep('designs')} onNext={() => setStep('photos')} />}
      {step === 'photos' && <Photopicker onBack={() => setStep('embossing')} onNext={() => setStep('builder')} />}
      {step === 'builder' && <ProjectBuilder onBack={() => setStep('photos')} onFinish={() => setStep('index')} />}
    </PhoneFrame>
  )
}
