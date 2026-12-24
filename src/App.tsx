import './App.css'
import { Body1 } from './components/Body1'
import { Body2 } from './components/Body2'
import { Body3 } from './components/Body3'
import { Footer } from './components/Footer'

import { HeroSection } from './components/HeroSection'


function App() {

  return (
    <>
      { /*Hero Section*/}
      <HeroSection />
      {/*Body1 */}
      <Body1/>
      {/*Body2 */}
      <Body2/>
      {/*Body3 */}
      <Body3/>
      {/*Footer */}
      <Footer/>
    </>
  )
}

export default App
