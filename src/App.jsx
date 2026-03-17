import React, { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Career from './components/Career'
import Education from './components/Education'
import Skills from './components/Skills'
import Footer from './components/Footer'
import './index.css'

gsap.registerPlugin(ScrollTrigger)

function App() {
  useEffect(() => {
    const lenis = new Lenis()

    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0)

    // Handle smooth scroll links with offset
    const handleAnchorClick = (e) => {
      const href = e.currentTarget.getAttribute('href')
      if (href && href.startsWith('#')) {
        e.preventDefault()
        const targetId = href.substring(1)
        const targetElement = document.getElementById(targetId)
        if (targetElement) {
          lenis.scrollTo(targetElement, {
            offset: -100, // Offset for sticky header
            duration: 1.5,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
          })
        }
      }
    }

    const links = document.querySelectorAll('a[href^="#"]')
    links.forEach(link => link.addEventListener('click', handleAnchorClick))

    // Global GSAP Entrance Animations
    const fadeEls = document.querySelectorAll('.animate-gsap')
    fadeEls.forEach((el) => {
      gsap.fromTo(el, 
        { 
          opacity: 0, 
          y: 50 
        }, 
        {
          opacity: 1, 
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none none'
          }
        }
      )
    })

    // Parallax for background decorations
    gsap.to('.decor-1', {
      y: -200,
      ease: 'none',
      scrollTrigger: {
        trigger: 'body',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1
      }
    })

    gsap.to('.decor-2', {
      y: 150,
      ease: 'none',
      scrollTrigger: {
        trigger: 'body',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.5
      }
    })

    // Image Parallax for Career (Desktop only)
    if (window.innerWidth > 1024) {
      const careerImgs = document.querySelectorAll('.career-item-image')
      careerImgs.forEach(img => {
        gsap.to(img, {
          yPercent: 15,
          ease: 'none',
          scrollTrigger: {
            trigger: img.closest('.career-item'),
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        })
      })
    }

    // Scroll Progress Animation
    gsap.to('.scroll-progress', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: 'body',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3
      }
    })

    return () => {
      lenis.destroy()
      links.forEach(link => link.removeEventListener('click', handleAnchorClick))
    }
  }, [])

  return (
    <div className="App">
      <div className="bg-decorations">
        <div className="decor-circle decor-1"></div>
        <div className="decor-circle decor-2"></div>
        <div className="decor-circle decor-3"></div>
      </div>
      <Header />
      <Hero />
      <About />
      <Career />
      <Education />
      <Skills />
      <Footer />
    </div>
  )
}

export default App
