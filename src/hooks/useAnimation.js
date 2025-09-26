import { useState, useEffect, useRef } from 'react'

export function useAnimation() {
  const [isDancing, setIsDancing] = useState(false)
  const [animationCount, setAnimationCount] = useState(0)
  const intervalRef = useRef(null)

  const toggleDancing = () => {
    setIsDancing(prev => !prev)
  }

  const startDancing = () => {
    setIsDancing(true)
  }

  const stopDancing = () => {
    setIsDancing(false)
  }

  useEffect(() => {
    if (isDancing) {
      intervalRef.current = setInterval(() => {
        setAnimationCount(prev => prev + 1)
      }, 2000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isDancing])

  return {
    isDancing,
    animationCount,
    toggleDancing,
    startDancing,
    stopDancing
  }
}