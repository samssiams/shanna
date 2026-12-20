import { useEffect, useState } from 'react'
import './LoveLetter.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
import Layout from './layout/Layout'
import Home from './pages/Home'
import LoveLetter from './pages/LoveLetter'
import Scrapbook from './pages/Scrapbook'
import Test from './pages/Test'
import OpeningAnimation from './components/OpeningAnimation'
import BirthdayMusic from './components/BirthdayMusic'

const OPENING_TIMINGS = {
  animateOutAtMs: 9550,
  showContentAtMs: 10000,
}

const router = createBrowserRouter(createRoutesFromElements(
  <Route path='/' element={<Layout />}>
    <Route index element={<Home />} />
    <Route path='love-letter' element={<LoveLetter />} />
    <Route path='scrapbook' element={<Scrapbook />} />
    <Route path='test' element={<Test />} />
  </Route>
))

const App = () => {
  const [introStarted, setIntroStarted] = useState(false)
  const [loading, setLoading] = useState(true)
  const [showContent, setShowContent] = useState(false)
  const [animateOut, setAnimateOut] = useState(false)

  useEffect(() => {
    if (!introStarted) return undefined

    const exitTimer = window.setTimeout(() => setAnimateOut(true), OPENING_TIMINGS.animateOutAtMs)
    const revealTimer = window.setTimeout(() => {
      setShowContent(true)
      setLoading(false)
    }, OPENING_TIMINGS.showContentAtMs)

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(revealTimer)
    }
  }, [introStarted])

  return (
    <>
      {loading && <OpeningAnimation started={introStarted} animateOut={animateOut} />}
      {showContent && <RouterProvider router={router} />}
      <BirthdayMusic showControl={loading} introStarted={introStarted} onStart={() => setIntroStarted(true)} />
    </>
  )
}

export default App
