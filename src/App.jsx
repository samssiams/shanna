import { useEffect, useRef, useState } from 'react'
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
  const [loadingElapsedMs, setLoadingElapsedMs] = useState(0)
  const [loadingCycle, setLoadingCycle] = useState(0)
  const [songRestartToken, setSongRestartToken] = useState(0)
  const introStartedAt = useRef(0)

  useEffect(() => {
    if (!introStarted) return undefined

    let frameId
    const updateLoading = (now) => {
      const elapsed = Math.min(now - introStartedAt.current, OPENING_TIMINGS.showContentAtMs)
      setLoadingElapsedMs(Math.round(elapsed))
      setAnimateOut(elapsed >= OPENING_TIMINGS.animateOutAtMs)

      if (elapsed >= OPENING_TIMINGS.showContentAtMs) {
        setShowContent(true)
        setLoading(false)
        return
      }

      frameId = window.requestAnimationFrame(updateLoading)
    }

    frameId = window.requestAnimationFrame(updateLoading)

    return () => {
      window.cancelAnimationFrame(frameId)
    }
  }, [introStarted])

  const startIntro = () => {
    introStartedAt.current = window.performance.now()
    setLoadingElapsedMs(0)
    setIntroStarted(true)
  }

  const seekLoading = (value) => {
    const elapsed = Math.min(Math.max(Number(value), 0), OPENING_TIMINGS.showContentAtMs)
    introStartedAt.current = window.performance.now() - elapsed
    setLoadingElapsedMs(elapsed)
    if (elapsed === 0) {
      setLoadingCycle((cycle) => cycle + 1)
      setSongRestartToken((token) => token + 1)
    }
    setAnimateOut(elapsed >= OPENING_TIMINGS.animateOutAtMs)
    setLoading(true)
    setShowContent(false)
  }

  return (
    <>
      {loading && <OpeningAnimation key={loadingCycle} started={introStarted} animateOut={animateOut} elapsedMs={loadingElapsedMs} onSeek={seekLoading} />}
      {showContent && <RouterProvider router={router} />}
      <BirthdayMusic showControl={loading} introStarted={introStarted} onStart={startIntro} restartToken={songRestartToken} />
    </>
  )
}

export default App
