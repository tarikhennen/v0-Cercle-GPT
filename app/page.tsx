"use client"

import type React from "react"
import { useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import {
  ArrowRight,
  Star,
  MessageSquare,
  Zap,
  Shield,
  Brain,
  Sparkles,
  Mail,
  MapPin,
  Github,
  Twitter,
  Linkedin,
  Plus,
  Minus,
  GraduationCap,
  Menu,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import Image from "next/image"

function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo and Brand */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Image src="/cercle-gpt-logo.png" alt="Cercle GPT Logo" width={36} height={36} className="rounded-lg" />
            <span className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">Cercle GPT</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              Fonctionnalités
            </a>
            <a
              href="#testimonials"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              Témoignages
            </a>
            <a
              href="#faq"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              FAQ
            </a>
            <a
              href="#contact"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              Contact
            </a>
            <a href="https://app.cercle-gpt.com/login" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="bg-transparent">
                Se connecter
              </Button>
            </a>
            <a href="https://app.cercle-gpt.com/register" target="_blank" rel="noopener noreferrer">
              <Button>Accéder à la bêta</Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-600 dark:text-gray-300"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100 dark:border-gray-800 space-y-1">
            {[
              { href: "#features", label: "Fonctionnalités" },
              { href: "#testimonials", label: "Témoignages" },
              { href: "#faq", label: "FAQ" },
              { href: "#contact", label: "Contact" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 px-2 text-base text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors rounded-md"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 flex flex-col gap-2">
              <a href="https://app.cercle-gpt.com/login" target="_blank" rel="noopener noreferrer" className="block">
                <Button variant="outline" className="w-full bg-transparent">
                  Se connecter
                </Button>
              </a>
              <a href="https://app.cercle-gpt.com/register" target="_blank" rel="noopener noreferrer" className="block">
                <Button className="w-full">Accéder à la bêta</Button>
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

// Hero Section Component
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden pt-20 sm:pt-32">
      <div className="absolute top-20 left-10 w-48 sm:w-72 h-48 sm:h-72 bg-blue-400/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-64 sm:w-96 h-64 sm:h-96 bg-purple-400/20 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 mb-6 sm:mb-8 max-w-xs sm:max-w-none"
        >
          <GraduationCap className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0" />
          <span className="text-xs sm:text-sm font-medium text-blue-700 dark:text-blue-300 text-center">
            En développement — Bêta exclusive IHECS Master 2
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6 leading-tight text-balance"
        >
          Multipliez vos perspectives
          <br />
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            académiques
          </span>
          <br />
          avec plusieurs IA
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base sm:text-xl text-gray-600 dark:text-gray-300 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed px-2"
        >
          Comparez instantanément les réponses de GPT-4, Claude, Gemini et plus encore. Enrichissez vos mémoires,
          affinez votre pensée critique et découvrez des angles d'analyse inédits pour vos travaux académiques.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-4 px-4 sm:px-0"
        >
          <a href="https://app.cercle-gpt.com/register" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
            <Button size="lg" className="text-base sm:text-lg px-8 py-5 sm:py-6 w-full sm:w-auto">
              Accéder à la bêta
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </a>
          <Button variant="outline" size="lg" className="text-base sm:text-lg px-8 py-5 sm:py-6 bg-transparent w-full sm:w-auto">
            Voir la démo
          </Button>
        </motion.div>

        {/* Login Link Below CTA Buttons */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-sm text-gray-600 dark:text-gray-400 mb-10 sm:mb-16"
        >
          Vous avez déjà un compte ?{" "}
          <a
            href="https://app.cercle-gpt.com/login"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
          >
            Se connecter
          </a>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto"
        >
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-1 sm:mb-2">5</div>
            <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Outils IA</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-1 sm:mb-2">19</div>
            <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Modèles IA</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-1 sm:mb-2">150+</div>
            <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-tight">Utilisateurs</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Features Section Component
function FeaturesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const features = [
    {
      title: "Bibliothèque de Prompts",
      description:
        "Créez et partagez des modèles de prompts pour vos analyses stratégiques, recherches académiques ou rapports de consulting.",
      preview: (
        <div className="bg-slate-800 rounded-lg p-4 space-y-2">
          <div className="text-xs text-slate-400 mb-3 flex items-center gap-2">
            <MessageSquare className="w-3 h-3" />
            Bibliothèque de Prompts
          </div>
          <div className="bg-slate-700/50 rounded-md px-3 py-2 flex items-center gap-2 text-sm text-slate-300">
            <span className="text-slate-500">📄</span> Analyse SWOT
          </div>
          <div className="bg-slate-700/50 rounded-md px-3 py-2 flex items-center gap-2 text-sm text-slate-300">
            <span className="text-slate-500">📄</span> Synthèse de rapport
          </div>
          <div className="bg-emerald-600/80 rounded-md px-3 py-2 flex items-center justify-between text-sm text-white">
            <span className="flex items-center gap-2">
              <span>📄</span> Revue de littérature
            </span>
            <Sparkles className="w-4 h-4" />
          </div>
        </div>
      ),
    },
    {
      title: "Signets",
      description: "Sauvegardez vos meilleures analyses et insights pour les retrouver et les réutiliser facilement.",
      preview: (
        <div className="bg-slate-800 rounded-lg p-4 space-y-2">
          <div className="text-xs text-emerald-400 mb-3 flex items-center gap-2">
            <Star className="w-3 h-3" />
            Conversations Sauvegardées
          </div>
          <div className="bg-slate-700/50 rounded-md px-3 py-2 flex items-center gap-2 text-sm text-slate-300">
            <span className="text-amber-400">🔖</span> Benchmark concurrentiel
          </div>
          <div className="bg-slate-700/50 rounded-md px-3 py-2 flex items-center gap-2 text-sm text-slate-300">
            <span className="text-amber-400">🔖</span> Plan stratégique Q4
          </div>
          <div className="bg-slate-700/50 rounded-md px-3 py-2 flex items-center gap-2 text-sm text-slate-300">
            <span className="text-amber-400">🔖</span> Notes de recherche
          </div>
        </div>
      ),
    },
    {
      title: "Anonymisation",
      description:
        "Protégez les données sensibles de vos clients, entreprises ou participants de recherche avant analyse.",
      preview: (
        <div className="bg-slate-800 rounded-lg p-4">
          <div className="text-xs text-slate-400 mb-3 flex items-center gap-2">
            <Shield className="w-3 h-3" />
            Protection de la Vie Privée
          </div>
          <div className="bg-slate-700/50 rounded-md px-3 py-2 text-sm text-slate-300 mb-3">
            Le CA de TechCorp est de 12M€
          </div>
          <div className="flex justify-center mb-3">
            <div className="w-6 h-6 border-2 border-slate-500 border-t-emerald-400 rounded-full animate-spin" />
          </div>
          <div className="bg-slate-700/50 rounded-md px-3 py-2 text-sm text-slate-300 flex items-center gap-1">
            <span>Le CA de</span>
            <span className="bg-emerald-600 px-2 py-0.5 rounded text-xs">████</span>
            <span>est de</span>
            <span className="bg-emerald-600 px-2 py-0.5 rounded text-xs">███</span>
          </div>
        </div>
      ),
    },
    {
      title: "Constructeur d'Agent",
      description:
        "Créez des assistants IA spécialisés : analyste financier, coach de mémoire, ou assistant de projet.",
      preview: (
        <div className="bg-slate-800 rounded-lg p-4">
          <div className="text-xs text-purple-400 mb-4 flex items-center gap-2">
            <Brain className="w-3 h-3" />
            Constructeur d'Agent Visuel
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-slate-600 rounded-lg flex items-center justify-center text-emerald-400 text-xs font-medium">
                <div className="w-2 h-2 bg-emerald-400 rounded-full" />
              </div>
              <span className="text-xs text-slate-400 mt-1">Brief</span>
            </div>
            <div className="h-px bg-slate-600 flex-1" />
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-slate-600 rounded-lg flex items-center justify-center text-emerald-400 text-xs font-medium">
                <div className="w-2 h-2 bg-emerald-400 rounded-full" />
              </div>
              <span className="text-xs text-slate-400 mt-1">LLM</span>
            </div>
            <div className="h-px bg-slate-600 flex-1" />
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-slate-600 rounded-lg flex items-center justify-center text-emerald-400 text-xs font-medium">
                <div className="w-2 h-2 bg-emerald-400 rounded-full" />
              </div>
              <span className="text-xs text-slate-400 mt-1">Analyse</span>
            </div>
            <div className="h-px bg-slate-600 flex-1" />
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-slate-600 rounded-lg flex items-center justify-center text-emerald-400 text-xs font-medium">
                <div className="w-2 h-2 bg-emerald-400 rounded-full" />
              </div>
              <span className="text-xs text-slate-400 mt-1">Rapport</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Mémoire Persistante",
      description:
        "L'IA retient votre contexte professionnel et académique. Plus besoin de vous répéter à chaque session.",
      preview: (
        <div className="bg-slate-800 rounded-lg p-4">
          <div className="text-xs text-pink-400 mb-3 flex items-center gap-2">
            <Brain className="w-3 h-3" />
            Mémoire Persistante
          </div>
          <div className="space-y-2">
            <div className="bg-slate-700/50 rounded-md px-3 py-2 flex items-center gap-2 text-sm text-slate-300">
              <span className="w-2 h-2 bg-pink-400 rounded-full" />
              Consultant en stratégie
            </div>
            <div className="bg-slate-700/50 rounded-md px-3 py-2 flex items-center gap-2 text-sm text-slate-300">
              <span className="w-2 h-2 bg-pink-400 rounded-full" />
              Projet : transformation digitale
            </div>
            <div className="bg-slate-700/50 rounded-md px-3 py-2 flex items-center gap-2 text-sm text-slate-300">
              <span className="w-2 h-2 bg-pink-400 rounded-full" />
              Secteur : retail & e-commerce
            </div>
          </div>
          <div className="text-right text-xs text-slate-500 mt-2">Sauvegarde auto</div>
        </div>
      ),
    },
    {
      title: "Pièces Jointes",
      description: "Analysez vos PDF, présentations, données Excel et documents de recherche directement avec l'IA.",
      preview: (
        <div className="bg-slate-800 rounded-lg p-4">
          <div className="text-xs text-slate-400 mb-3 flex items-center gap-2">
            <Plus className="w-3 h-3" />
            Analyse de Fichiers
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-300">business_plan.pdf</span>
              <span className="text-slate-400 text-xs">100%</span>
            </div>
            <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 w-full rounded-full" />
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-300">financials_2024.xlsx</span>
              <span className="text-slate-400 text-xs">100%</span>
            </div>
            <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 w-full rounded-full" />
            </div>
            <div className="bg-blue-600/30 border border-blue-500/50 rounded-md px-3 py-2 text-sm text-blue-300 mt-2">
              Extraction des KPIs...
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Paramètres Personnalisés",
      description:
        "Configurez le ton, la longueur et le style des réponses selon vos besoins : académique, professionnel ou créatif.",
      preview: (
        <div className="bg-slate-800 rounded-lg p-4">
          <div className="text-xs text-slate-400 mb-3 flex items-center gap-2">
            <Zap className="w-3 h-3" />
            Préférences
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-300">Ton professionnel</span>
              <div className="w-10 h-5 bg-emerald-500 rounded-full relative">
                <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-300">Citations APA</span>
              <div className="w-10 h-5 bg-emerald-500 rounded-full relative">
                <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-300">Export PDF</span>
              <div className="w-10 h-5 bg-emerald-500 rounded-full relative">
                <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full" />
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ]

  return (
    <section id="features" ref={ref} className="py-14 sm:py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4 text-balance">
            Des outils pensés pour les professionnels et étudiants
          </h2>
          <p className="text-base sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Que vous soyez consultant, manager ou étudiant, optimisez vos analyses, recherches et prises de décision
            avec une suite complète d'outils IA.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={index === features.length - 1 ? "sm:col-span-2 lg:col-span-1 lg:col-start-2" : ""}
            >
              <Card className="h-full overflow-hidden border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                <div className="p-2">{feature.preview}</div>
                <div className="p-4 sm:p-6 pt-3 sm:pt-4">
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">{feature.description}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Testimonials Section Component
function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const testimonials = [
    {
      name: "Sophie Dubois",
      role: "Étudiante Master 2, Communication",
      university: "IHECS",
      content:
        "Comparer les réponses de 5 IA différentes m'a permis d'identifier des angles d'analyse que je n'aurais jamais trouvés seule. Mon mémoire sur les réseaux sociaux a gagné en profondeur grâce à ces perspectives multiples.",
      avatar: "👩‍🎓",
    },
    {
      name: "Thomas Laurent",
      role: "Étudiant Master 2, Journalisme",
      university: "IHECS",
      content:
        "Pour mes enquêtes journalistiques, pouvoir confronter différentes IA m'aide à vérifier les faits sous plusieurs angles. C'est devenu indispensable pour ma rigueur professionnelle.",
      avatar: "👨‍💼",
    },
    {
      name: "Marie Petit",
      role: "Étudiante Master 2, Relations Publiques",
      university: "IHECS",
      content:
        "J'ai divisé par deux le temps de mes recherches bibliographiques. Les synthèses multi-IA m'aident à structurer mes idées et à identifier rapidement les sources les plus pertinentes.",
      avatar: "👩‍💻",
    },
  ]

  return (
    <section id="testimonials" ref={ref} className="py-14 sm:py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4 text-balance">Ils excellent avec Cercle GPT</h2>
          <p className="text-base sm:text-xl text-gray-600 dark:text-gray-400">
            Découvrez comment les étudiants IHECS utilisent le multi-IA pour leurs travaux académiques
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <Card className="p-6 h-full">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-3xl">{testimonial.avatar}</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</p>
                    <p className="text-sm text-blue-600 dark:text-blue-400">{testimonial.university}</p>
                  </div>
                </div>
                <p className="text-gray-700 dark:text-gray-300 italic">"{testimonial.content}"</p>
                <div className="flex text-yellow-400 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// FAQ Section Component
function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const faqs = [
    {
      question: "Pourquoi utiliser plusieurs IA plutôt qu'une seule ?",
      answer:
        "Chaque modèle d'IA a ses forces : GPT-4 excelle en créativité, Claude en analyse nuancée, Gemini en recherche factuelle. En les comparant, vous obtenez une vision plus complète et développez votre esprit critique, essentiel pour vos travaux académiques.",
    },
    {
      question: "Comment Cercle GPT améliore-t-il mes recherches de mémoire ?",
      answer:
        "En posant la même question à 5 IA différentes, vous découvrez des angles d'analyse variés, identifiez des sources complémentaires et construisez une argumentation plus solide. C'est comme avoir 5 assistants de recherche avec des expertises différentes.",
    },
    {
      question: "Est-ce que l'utilisation de Cercle GPT respecte l'intégrité académique ?",
      answer:
        "Absolument. Cercle GPT est un outil de recherche et d'analyse, pas un générateur de contenu à copier-coller. Nous incluons des outils de citation et encourageons l'utilisation critique des réponses pour enrichir votre réflexion personnelle.",
    },
    {
      question: "Quels types de travaux académiques sont adaptés à Cercle GPT ?",
      answer:
        "Mémoires, projets de recherche, analyses critiques, revues de littérature, préparation d'exposés, brainstorming créatif, vérification de faits journalistiques... Tout travail nécessitant recherche et analyse approfondie.",
    },
    {
      question: "Puis-je collaborer avec d'autres étudiants IHECS ?",
      answer:
        "Oui ! Partagez vos conversations multi-IA, travaillez ensemble sur des projets de groupe et apprenez des découvertes de vos pairs. La collaboration enrichit l'expérience d'apprentissage.",
    },
    {
      question: "Comment mes données académiques sont-elles protégées ?",
      answer:
        "Toutes vos conversations sont chiffrées de bout en bout. Nous ne partageons jamais vos recherches ou données personnelles. Votre travail académique reste strictement confidentiel et vous appartient entièrement.",
    },
  ]

  return (
    <section id="faq" ref={ref} className="py-14 sm:py-20 bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">Questions fréquentes</h2>
          <p className="text-base sm:text-xl text-gray-600 dark:text-gray-400">Tout ce que vous devez savoir sur Cercle GPT</p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full p-4 sm:p-6 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors gap-3"
                >
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">{faq.question}</h3>
                  {openIndex === index ? (
                    <Minus className="w-5 h-5 text-gray-500 flex-shrink-0" />
                  ) : (
                    <Plus className="w-5 h-5 text-gray-500 flex-shrink-0" />
                  )}
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-600 dark:text-gray-400">{faq.answer}</p>
                  </div>
                )}
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Contact Section Component
function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [gdprConsent, setGdprConsent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!gdprConsent) {
      alert("Veuillez accepter la politique de confidentialité pour continuer.")
      return
    }
    alert("Message envoyé avec succès !")
  }

  return (
    <section id="contact" ref={ref} className="py-14 sm:py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">Contactez-nous</h2>
            <p className="text-base sm:text-xl text-gray-600 dark:text-gray-400 mb-6 sm:mb-8">
              Des questions ? Nous serions ravis de vous entendre. Envoyez-nous un message et nous vous répondrons dans
              les plus brefs délais.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                  <Mail className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Email</h3>
                  <p className="text-gray-600 dark:text-gray-400">hello@lecercle.ai</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Adresse</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Avenue des Volontaires 19, 1060 Auderghem (Belgique)
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="p-4 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <Label htmlFor="firstName">Prénom</Label>
                    <Input id="firstName" placeholder="Jean" required />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Nom</Label>
                    <Input id="lastName" placeholder="Dupont" required />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="jean.dupont@ihecs.be" required />
                </div>

                <div>
                  <Label htmlFor="subject">Sujet</Label>
                  <Input id="subject" placeholder="Comment pouvons-nous vous aider ?" required />
                </div>

                <div>
                  <Label htmlFor="contactMessage">Message</Label>
                  <Textarea id="contactMessage" placeholder="Parlez-nous de votre demande..." rows={5} required />
                </div>

                <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <Checkbox
                    id="gdpr-contact"
                    checked={gdprConsent}
                    onCheckedChange={(checked) => setGdprConsent(checked as boolean)}
                    required
                  />
                  <Label htmlFor="gdpr-contact" className="text-sm leading-relaxed cursor-pointer">
                    J'accepte que mes données soient collectées et traitées conformément à la{" "}
                    <a
                      href="https://lecercle.ai/politique-de-confidentialite/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                    >
                      politique de confidentialité
                    </a>{" "}
                    de Cercle GPT. *
                  </Label>
                </div>

                <Button type="submit" className="w-full">
                  Envoyer le message
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// Footer Component
function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
              <Image src="/cercle-gpt-logo.png" alt="Cercle GPT Logo" width={32} height={32} className="rounded-lg" />
              <h3 className="text-xl sm:text-2xl font-bold">Cercle GPT</h3>
            </div>
            <p className="text-gray-400 mb-4 text-sm sm:text-base">Plateforme multi-IA pour les étudiants et chercheurs de l'IHECS.</p>
            <div className="flex gap-4">
              <Github className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Linkedin className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Produit */}
          <div>
            <h4 className="font-semibold mb-4">Produit</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  Fonctionnalités
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Bêta IHECS
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Liste d'attente
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Documentation
                </a>
              </li>
            </ul>
          </div>

          {/* Ressources */}
          <div>
            <h4 className="font-semibold mb-4">Ressources</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Guide d'utilisation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Tutoriels
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Communauté
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Centre d'aide
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Nous contacter
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Statut
                </a>
              </li>
              <li>
                <a
                  href="https://lecercle.ai/politique-de-confidentialite/"
                  className="hover:text-white transition-colors"
                >
                  Confidentialité
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Cercle GPT. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}

// Main Website Component
export default function CercleGPTWebsite() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </div>
  )
}
