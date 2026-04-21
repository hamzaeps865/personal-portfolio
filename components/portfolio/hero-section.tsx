"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { personalInfo } from "@/data/portfolio"
import Image from "next/image"

const roles = ["Frontend Developer", "Next.js Engineer"]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState("")
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
      } else {
        timeout = setTimeout(() => setTyping(false), 1800)
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45)
      } else {
        setRoleIndex((i) => (i + 1) % roles.length)
        setTyping(true)
      }
    }

    return () => clearTimeout(timeout)
  }, [displayed, typing, roleIndex])

  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
    >
      {/* subtle background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">

          {/* ── LEFT: content ── */}
          <div className="flex-1 space-y-5">
            <motion.p variants={itemVariants} className="text-muted-foreground text-lg">
              Hello! I am
            </motion.p>

            <motion.div variants={itemVariants}>
              <span className="bg-yellow-400 text-black font-bold text-3xl sm:text-4xl px-2 py-0.5 rounded-sm">
                {personalInfo.name}
              </span>
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-center gap-1 text-yellow-400 font-bold text-3xl sm:text-4xl min-h-[2.5rem]">
              <span>{displayed}</span>
              <span className="animate-pulse">|</span>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-muted-foreground text-base sm:text-lg max-w-xl leading-relaxed"
            >
              {personalInfo.tagline}
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-2">
              <Button
                size="lg"
                variant="default"
                className="bg-foreground text-background hover:bg-foreground/90"
                asChild
              >
                <a href={personalInfo.resumeUrl} download>
                  <Download className="mr-2 h-4 w-4" />
                  Download CV
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("#projects")}
                className="group"
              >
                See My Work
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </motion.div>
          </div>

          {/* ── RIGHT: avatar ── */}
          <motion.div
            variants={itemVariants}
            className="flex-shrink-0"
          >
            <div className="relative w-56 h-56 sm:w-72 sm:h-72">
              {/* glowing ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-yellow-400 via-primary to-primary/30 p-[3px]">
                <div className="w-full h-full rounded-full overflow-hidden bg-background">
                  <Image
                    src={personalInfo.avatar}
                    alt={personalInfo.name}
                    fill
                    className="object-cover rounded-full"
                    priority
                  />
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  )
}
