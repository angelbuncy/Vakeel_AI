'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CursorEffect() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    const unhoverElements = () => setIsHovering(false)
    const hoverElements = () => setIsHovering(true)

    window.addEventListener('mousemove', updateMousePosition)

    // Add event listeners to all interactive elements to enlarge the cursor
    const interactiveSelectors = 'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
    const setupListeners = () => {
      document.querySelectorAll(interactiveSelectors).forEach(el => {
        el.addEventListener('mouseenter', hoverElements)
        el.addEventListener('mouseleave', unhoverElements)
      })
    }

    setupListeners()
    
    // Setup MutationObserver to handle dynamically added elements
    const observer = new MutationObserver((mutations) => {
      if (mutations.length > 0) setupListeners()
    })
    
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', updateMousePosition)
      document.querySelectorAll(interactiveSelectors).forEach(el => {
        el.removeEventListener('mouseenter', hoverElements)
        el.removeEventListener('mouseleave', unhoverElements)
      })
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <motion.div
        className="cursor-dot"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          scale: isHovering ? 0 : 1,
          opacity: 1
        }}
        transition={{ type: 'tween', ease: 'backOut', duration: 0.1 }}
      />
      <motion.div
        className="cursor-outline"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
          scale: isHovering ? 1.5 : 1,
          opacity: isHovering ? 0.2 : 0.5
        }}
        transition={{ type: 'tween', ease: 'easeOut', duration: 0.2 }}
      />
      <style jsx global>{`
        body {
          cursor: none;
        }
        
        a, button, input, textarea, select, [tabindex]:not([tabindex="-1"]) {
          cursor: none;
        }

        .cursor-dot {
          position: fixed;
          top: 0;
          left: 0;
          width: 8px;
          height: 8px;
          background-color: var(--accent-primary);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
        }

        .cursor-outline {
          position: fixed;
          top: 0;
          left: 0;
          width: 32px;
          height: 32px;
          border: 2px solid var(--accent-primary);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9998;
        }
      `}</style>
    </>
  )
}
