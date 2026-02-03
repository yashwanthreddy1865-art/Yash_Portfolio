import { useEffect, useRef, useState } from 'react'
import './App.css'
import { 
  Calendar, 
  MapPin, 
  Mail, 
  Phone, 
  Linkedin, 
  Database,
  GraduationCap,
  Award,
  CheckCircle2,
  ArrowRight,
  Download,
  Sparkles,
  Cpu,
  Ruler,
  Factory,
  ClipboardCheck,
  TrendingUp,
  Shield,
  Zap,
  Car,
  Box,
  Microchip,
  ChevronLeft,
  ChevronRight,
  X,
  Move3d
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

// Hero Section Component
function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect()
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height
        })
      }
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section 
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-mesh"
    >
      {/* Animated Background */}
      <div 
        className="absolute inset-0 opacity-60"
        style={{
          background: `
            radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(99, 102, 241, 0.15) 0%, transparent 40%),
            radial-gradient(circle at ${100 - mousePosition.x * 100}% ${100 - mousePosition.y * 100}%, rgba(139, 92, 246, 0.1) 0%, transparent 40%)
          `
        }}
      />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-indigo-400 font-mono text-sm tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Welcome to my portfolio</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="text-white/80 block text-2xl md:text-3xl font-normal mb-2 font-sans">
                  Hello, I'm
                </span>
                <span className="text-white">Yashwanth</span>
                <span className="text-white block">Kanthala</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gradient font-medium">
                Mechanical Engineer
              </p>
              
              <p className="text-lg text-white/70 max-w-lg leading-relaxed">
                Entry-level Mechanical Engineer with strong hands-on experience in manufacturing engineering, 
                mechanical design, and process optimization within onsite industrial environments. 
                Detail-oriented, safety-focused, and highly motivated to grow within electrification, 
                manufacturing, and product engineering organizations.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <a href="#contact">
                <Button 
                  size="lg" 
                  className="bg-indigo-500 hover:bg-indigo-600 text-white px-8 group"
                >
                  Get In Touch
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white/20 text-white hover:bg-white/10 px-8"
              >
                <Download className="mr-2 w-4 h-4" />
                Download CV
              </Button>
            </div>
            
            <div className="flex items-center gap-6 pt-4">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-indigo-400 transition-colors">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="mailto:ykant1@unh.newhaven.edu" className="text-white/50 hover:text-indigo-400 transition-colors">
                <Mail className="w-6 h-6" />
              </a>
              <a href="tel:+12032024823" className="text-white/50 hover:text-indigo-400 transition-colors">
                <Phone className="w-6 h-6" />
              </a>
            </div>
          </div>
          
          {/* Profile Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500/30 to-violet-500/30 rounded-3xl blur-2xl animate-pulse-glow" />
              
              {/* Image Container */}
              <div className="relative w-80 h-96 md:w-96 md:h-[28rem] rounded-3xl overflow-hidden border border-white/10 animate-float">
                <img 
                  src="/profile.jpg" 
                  alt="Yashwanth Kanthala" 
                  className="w-full h-full object-cover object-top"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
              
              {/* Floating Badge - Location */}
              <div className="absolute -bottom-4 -left-4 glass-card rounded-2xl p-4 animate-float" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">West Haven, CT</p>
                    <p className="text-white/60 text-sm">Available</p>
                  </div>
                </div>
              </div>
              
              {/* Floating Badge - Education */}
              <div className="absolute -top-4 -right-4 glass-card rounded-2xl p-4 animate-float" style={{ animationDelay: '2s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-violet-500/20 rounded-xl flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-violet-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">MS Mechanical</p>
                    <p className="text-white/60 text-sm">GPA: 3.60</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
        <span className="text-xs font-mono">Scroll to explore</span>
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/40 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}

// About Section Component
function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const highlights = [
    { value: 'Manufacturing', label: 'Engineering', icon: Factory },
    { value: 'Process', label: 'Optimization', icon: TrendingUp },
    { value: 'CAD/CAM', label: 'Design', icon: Ruler },
    { value: 'Quality', label: 'Focus', icon: Shield },
  ]

  return (
    <section 
      ref={sectionRef}
      id="about" 
      className="py-24 lg:py-32 relative"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className={`text-center mb-16 reveal-up ${isVisible ? 'revealed' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 mx-auto rounded-full" />
        </div>
        
        {/* Bio */}
        <div className={`max-w-3xl mx-auto text-center mb-20 reveal-up stagger-1 ${isVisible ? 'revealed' : ''}`}>
          <p className="text-lg md:text-xl text-white/70 leading-relaxed">
            I am an entry-level Mechanical Engineer with strong hands-on experience in manufacturing engineering, 
            mechanical design, and process optimization within onsite industrial environments. I have proven ability 
            to perform engineering survey work, standard computations, and low-complexity mechanical designs while 
            supporting operations, suppliers, and cross-functional teams.
          </p>
          <p className="text-lg md:text-xl text-white/70 leading-relaxed mt-6">
            I am detail-oriented, safety-focused, and highly motivated to grow within electrification, manufacturing, 
            and product engineering organizations. My expertise spans CAD design, CNC programming, sensor integration, 
            and lean manufacturing principles.
          </p>
        </div>
        
        {/* Highlights */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 mb-20 reveal-up stagger-2 ${isVisible ? 'revealed' : ''}`}>
          {highlights.map((item, index) => (
            <div 
              key={index} 
              className="glass-card rounded-2xl p-6 text-center glow-border hover:scale-105 transition-transform duration-300"
            >
              <item.icon className="w-8 h-8 text-indigo-400 mx-auto mb-3" />
              <p className="text-lg font-bold text-white mb-1">{item.value}</p>
              <p className="text-white/60 text-sm">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Skills Section Component - Interactive Design
function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [activeCategory, setActiveCategory] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const skillCategories = [
    {
      title: 'CAD & Design',
      icon: Ruler,
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { name: 'SolidWorks', level: 95 },
        { name: 'AutoCAD', level: 90 },
        { name: '3D Modeling', level: 92 },
        { name: 'GD&T', level: 88 },
        { name: 'FEA Analysis', level: 85 },
      ]
    },
    {
      title: 'Manufacturing',
      icon: Factory,
      color: 'from-orange-500 to-red-500',
      skills: [
        { name: 'CNC Programming', level: 87 },
        { name: 'Mastercam', level: 85 },
        { name: 'DFM/DFA', level: 90 },
        { name: 'Welding', level: 80 },
        { name: 'Sheet Metal', level: 85 },
      ]
    },
    {
      title: 'Systems & Software',
      icon: Database,
      color: 'from-green-500 to-emerald-500',
      skills: [
        { name: 'ERP Systems', level: 88 },
        { name: 'BOM Management', level: 92 },
        { name: 'PLM/PDM', level: 85 },
        { name: 'SAP', level: 78 },
        { name: 'MS Office', level: 95 },
      ]
    },
    {
      title: 'Sensors & Controls',
      icon: Cpu,
      color: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'Sensor Integration', level: 90 },
        { name: 'Load Cells', level: 88 },
        { name: 'PLC', level: 82 },
        { name: 'Test & Validation', level: 87 },
        { name: 'Calibration', level: 90 },
      ]
    },
    {
      title: 'Quality & Lean',
      icon: Shield,
      color: 'from-yellow-500 to-amber-500',
      skills: [
        { name: 'Six Sigma', level: 85 },
        { name: 'FMEA', level: 88 },
        { name: 'Root Cause Analysis', level: 90 },
        { name: 'Lean Manufacturing', level: 87 },
        { name: 'SOP Creation', level: 92 },
      ]
    },
    {
      title: 'Analysis Tools',
      icon: Zap,
      color: 'from-indigo-500 to-violet-500',
      skills: [
        { name: 'ANSYS', level: 88 },
        { name: 'MATLAB', level: 82 },
        { name: 'Python', level: 78 },
        { name: 'Tolerance Analysis', level: 90 },
        { name: 'Thermal FEA', level: 85 },
      ]
    },
  ]

  return (
    <section 
      ref={sectionRef}
      id="skills" 
      className="py-24 lg:py-32 relative"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className={`text-center mb-16 reveal-up ${isVisible ? 'revealed' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Technical Skills</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 mx-auto rounded-full mb-4" />
          <p className="text-white/60 max-w-2xl mx-auto">
            Comprehensive skill set spanning mechanical design, manufacturing systems, and quality assurance
          </p>
        </div>
        
        <div className={`grid lg:grid-cols-3 gap-8 reveal-up stagger-1 ${isVisible ? 'revealed' : ''}`}>
          {/* Category Selection */}
          <div className="lg:col-span-1 space-y-3">
            {skillCategories.map((category, index) => (
              <button
                key={index}
                onClick={() => setActiveCategory(index)}
                className={`w-full glass-card rounded-xl p-4 text-left transition-all duration-300 hover:scale-[1.02] ${
                  activeCategory === index 
                    ? 'bg-gradient-to-r ' + category.color + ' bg-opacity-20 border-indigo-500/50' 
                    : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                    <category.icon className="w-5 h-5 text-white" />
                  </div>
                  <span className={`font-semibold ${activeCategory === index ? 'text-white' : 'text-white/70'}`}>
                    {category.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
          
          {/* Skill Bars */}
          <div className="lg:col-span-2 glass-card rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-8">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${skillCategories[activeCategory].color} flex items-center justify-center`}>
                {(() => {
                  const Icon = skillCategories[activeCategory].icon
                  return <Icon className="w-6 h-6 text-white" />
                })()}
              </div>
              <h3 className="text-2xl font-bold text-white">{skillCategories[activeCategory].title}</h3>
            </div>
            
            <div className="space-y-6">
              {skillCategories[activeCategory].skills.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="text-white font-medium">{skill.name}</span>
                    <span className="text-indigo-400 font-mono">{skill.level}%</span>
                  </div>
                  <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full bg-gradient-to-r ${skillCategories[activeCategory].color} transition-all duration-1000 ease-out`}
                      style={{ 
                        width: isVisible ? `${skill.level}%` : '0%',
                        transitionDelay: `${index * 100}ms`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Quick Skills Tags */}
        <div className={`mt-12 reveal-up stagger-2 ${isVisible ? 'revealed' : ''}`}>
          <p className="text-white/60 text-center mb-4">Additional Expertise</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Process Design', 'NPD', 'KPI Monitoring', 'Cost Reduction', 'Continuous Improvement', 'Fixture Design', 'CNC Milling', 'Turning', 'Laser Cutting', 'Waterjet', 'Sensor Calibration', 'Temperature Sensors', 'Pressure Sensors', 'Force Sensors', 'CAPA', 'Standard Work', 'Visual Instructions', 'ECO/ECN', 'Configuration Control', 'Windchill'].map((skill, i) => (
              <Badge 
                key={i}
                className="px-4 py-2 bg-white/5 text-white/80 border border-white/10 hover:bg-indigo-500/20 hover:border-indigo-500/50 transition-all cursor-default"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// Experience Section Component
function ExperienceSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const experiences = [
    {
      title: 'Mechanical Design Intern – Manufacturing Engineering',
      company: '12-15 Molecular Diagnostics',
      location: 'East Haven, CT',
      period: 'Sep 2025 – Dec 2025',
      logo: '/company-logo.jpg',
      description: 'Supported manufacturing engineering operations by converting engineering requirements into production-ready drawings with GD&T compliance.',
      achievements: [
        'Reduced manufacturing rework by 20% through tolerance stack-up analysis and DFM/DFA principles',
        'Integrated force, pressure, and temperature sensors into mechanical assemblies',
        'Prepared engineering documentation including SOPs, visual work instructions, and torque specifications',
        'Maintained BOMs, routings, and configuration data within ERP systems',
        'Programmed and optimized CNC toolpaths in Mastercam for 3-axis Haas mills',
        'Collaborated with operations, machining, quality, suppliers, and test teams'
      ],
      skills: ['SolidWorks', 'AutoCAD', 'GD&T', 'Mastercam', 'ERP', 'DFM/DFA', 'Sensor Integration']
    },
    {
      title: 'Provost Teaching Assistant - Mechanical Engineering',
      company: 'University of New Haven',
      location: 'West Haven, CT',
      period: 'Jan 2025 – Dec 2025',
      logo: '/university.jpg',
      description: 'Supported laboratory operations through setup, integration, and calibration of various sensors and measurement systems.',
      achievements: [
        'Setup and calibrated load cells, force sensors, pressure transducers, and temperature sensors',
        'Assisted with experimental validation and documentation control',
        'Tracked KPIs for laboratory performance',
        'Communicated technical concepts clearly to students'
      ],
      skills: ['Sensor Calibration', 'Load Cells', 'Documentation', 'KPI Tracking', 'Teaching']
    }
  ]

  return (
    <section 
      ref={sectionRef}
      id="experience" 
      className="py-24 lg:py-32 relative"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className={`text-center mb-16 reveal-up ${isVisible ? 'revealed' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Professional Experience</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 mx-auto rounded-full" />
        </div>
        
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-white/10 md:-translate-x-1/2" />
          
          {/* Timeline Progress */}
          <div 
            className={`absolute left-4 md:left-1/2 top-0 w-0.5 bg-gradient-to-b from-indigo-500 to-violet-500 md:-translate-x-1/2 transition-all duration-1000 ${isVisible ? 'h-full' : 'h-0'}`}
          />
          
          {experiences.map((exp, index) => (
            <div 
              key={index}
              className={`relative mb-12 last:mb-0 reveal-up stagger-${index + 1} ${isVisible ? 'revealed' : ''}`}
            >
              <div className={`flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                {/* Content */}
                <div className="flex-1 md:text-right pl-12 md:pl-0 md:pr-12">
                  <div className={`glass-card rounded-2xl p-6 glow-border ${index % 2 === 0 ? 'md:ml-auto' : ''}`}>
                    {/* Company Logo */}
                    <div className={`flex items-center gap-4 mb-4 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                      <img 
                        src={exp.logo} 
                        alt={exp.company}
                        className="w-12 h-12 rounded-lg object-contain bg-white/10 p-1"
                      />
                      <div className={index % 2 === 0 ? 'md:text-right' : ''}>
                        <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                        <p className="text-indigo-400 font-medium">{exp.company}</p>
                      </div>
                    </div>
                    
                    <div className={`flex items-center gap-4 text-white/60 text-sm mb-4 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {exp.location}
                      </span>
                    </div>
                    
                    <p className="text-white/70 mb-4">{exp.description}</p>
                    
                    <ul className="space-y-2 mb-4">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-2 text-white/60 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-0.5 flex-shrink-0" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                    
                    <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                      {exp.skills.map((skill, i) => (
                        <Badge 
                          key={i}
                          className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-indigo-500 rounded-full border-4 border-background md:-translate-x-1/2 mt-6" />
                
                {/* Empty Space for alternating layout */}
                <div className="flex-1 hidden md:block" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Project Gallery Modal
function ProjectGallery({ images, isOpen, onClose, currentIndex, onPrev, onNext }: { 
  images: string[], 
  isOpen: boolean, 
  onClose: () => void,
  currentIndex: number,
  onPrev: () => void,
  onNext: () => void
}) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm" onClick={onClose}>
      <div className="relative max-w-5xl w-full mx-4" onClick={e => e.stopPropagation()}>
        <button 
          onClick={onClose}
          className="absolute -top-12 right-0 text-white/60 hover:text-white transition-colors"
        >
          <X className="w-8 h-8" />
        </button>
        
        <div className="relative">
          <img 
            src={images[currentIndex]} 
            alt={`Project image ${currentIndex + 1}`}
            className="w-full rounded-2xl"
          />
          
          {images.length > 1 && (
            <>
              <button 
                onClick={onPrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 glass-card rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={onNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 glass-card rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}
        </div>
        
        <div className="flex justify-center gap-2 mt-4">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => {}}
              className={`w-2 h-2 rounded-full transition-colors ${i === currentIndex ? 'bg-indigo-500' : 'bg-white/30'}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

// Projects Section Component
function ProjectsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [galleryImages, setGalleryImages] = useState<string[]>([])
  const [galleryIndex, setGalleryIndex] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const openGallery = (images: string[], index: number) => {
    setGalleryImages(images)
    setGalleryIndex(index)
    setGalleryOpen(true)
  }

  const projects = [
    {
      title: 'Robotic Arm for Pipetting – Automation Prototype',
      description: 'Designed a robotic arm for precise pipetting applications using CAD and kinematic analysis, achieving repeatable high-accuracy liquid handling.',
      icon: Move3d,
      images: [
        '/project-robotic-arm-1.jpg',
        '/project-robotic-arm-2.jpg',
        '/project-robotic-arm-3.jpg',
        '/project-robotic-arm-4.jpg'
      ],
      achievements: [
        'Optimized actuator placement, linkages, and motion paths for high-speed repetitive tasks',
        'Improved throughput and reduced cycle time through kinematic analysis',
        'Built and validated functional prototype with FEA-supported motion analysis',
        'Ensured durability through mechanical verification and testing'
      ],
      skills: ['SolidWorks', 'Kinematic Analysis', 'FEA', 'Actuator Design', 'Motion Path Optimization']
    },
    {
      title: 'Electronics Enclosure – Validation & Manufacturability',
      description: 'Conducted comprehensive GD&T, tolerance stack-up, and FEA to assess deformation, assembly risk, and thermal performance under operational loads.',
      icon: Box,
      images: [
        '/project-enclosure-1.jpg',
        '/project-enclosure-2.jpg',
        '/project-enclosure-3.jpg',
        '/project-enclosure-4.jpg'
      ],
      achievements: [
        'Performed GD&T and tolerance stack-up analysis for precision fit',
        'Conducted FEA to assess deformation and thermal performance',
        'Recommended DFM/DFA improvements reducing assembly errors',
        'Collaborated with cross-functional teams to meet production requirements'
      ],
      skills: ['GD&T', 'Tolerance Analysis', 'FEA', 'DFM/DFA', 'Thermal Analysis']
    },
    {
      title: 'PCB Thermal Management System Optimization',
      description: 'Performed thermal FEA to optimize PCB designs under constrained manufacturing and operational conditions, improving thermal reliability.',
      icon: Microchip,
      images: [
        '/project-pcb-1.jpg',
        '/project-pcb-2.jpg',
        '/project-pcb-3.jpg',
        '/project-pcb-4.jpg'
      ],
      achievements: [
        'Performed thermal FEA to optimize PCB designs under constraints',
        'Supported assembly feasibility and BOM preparation',
        'Improved thermal reliability by 20% through design optimization',
        'Conducted cross-team design reviews for thermal performance'
      ],
      skills: ['Thermal FEA', 'ANSYS', 'BOM Management', 'PCB Design', 'Heat Transfer']
    },
    {
      title: 'Mechanical System Assembly – Go-Kart Project',
      description: 'Designed chassis, suspension, and drivetrain assemblies using Creo and SolidWorks; conducted FEA for frame and suspension optimization.',
      icon: Car,
      images: [
        '/project-gokart-1.jpg',
        '/project-gokart-2.jpg',
        '/project-gokart-3.jpg',
        '/project-gokart-4.jpg'
      ],
      achievements: [
        'Designed chassis, suspension, and drivetrain using Creo and SolidWorks',
        'Conducted FEA for frame and suspension optimization',
        'Manufactured prototypes with CNC parts, welding, and rapid prototyping',
        'Performed full testing cycles to improve structural integrity and safety'
      ],
      skills: ['SolidWorks', 'Creo', 'FEA', 'CNC', 'Welding', 'Suspension Design']
    }
  ]

  return (
    <section 
      ref={sectionRef}
      id="projects" 
      className="py-24 lg:py-32 relative"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className={`text-center mb-16 reveal-up ${isVisible ? 'revealed' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Projects</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 mx-auto rounded-full mb-4" />
          <p className="text-white/60 max-w-2xl mx-auto">
            Key projects demonstrating expertise in mechanical design, FEA analysis, and manufacturing
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className={`group reveal-up stagger-${(index % 2) + 1} ${isVisible ? 'revealed' : ''}`}
            >
              <div className="glass-card rounded-2xl overflow-hidden glow-border transition-all duration-500 hover:scale-[1.02]">
                {/* Image Gallery Preview */}
                <div className="relative h-56 overflow-hidden">
                  <div className="grid grid-cols-2 gap-1 h-full">
                    {project.images.slice(0, 4).map((img, i) => (
                      <button
                        key={i}
                        onClick={() => openGallery(project.images, i)}
                        className="relative overflow-hidden group/img"
                      >
                        <img 
                          src={img} 
                          alt={`${project.title} - ${i + 1}`}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="text-white text-xs font-medium">View</span>
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-indigo-500/20 rounded-lg flex items-center justify-center">
                      <project.icon className="w-5 h-5 text-indigo-400" />
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  
                  <p className="text-white/60 mb-4 text-sm">
                    {project.description}
                  </p>
                  
                  <ul className="space-y-2 mb-4">
                    {project.achievements.slice(0, 3).map((achievement, i) => (
                      <li key={i} className="flex items-start gap-2 text-white/60 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-0.5 flex-shrink-0" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                  
                  {/* Highlighted Skills */}
                  <div className="border-t border-white/10 pt-4">
                    <p className="text-xs text-white/40 mb-2 uppercase tracking-wider">Key Skills</p>
                    <div className="flex flex-wrap gap-2">
                      {project.skills.map((skill, i) => (
                        <Badge 
                          key={i}
                          className="bg-gradient-to-r from-indigo-500/30 to-violet-500/30 text-indigo-200 border border-indigo-500/40"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Gallery Modal */}
      <ProjectGallery 
        images={galleryImages}
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        currentIndex={galleryIndex}
        onPrev={() => setGalleryIndex(prev => prev > 0 ? prev - 1 : galleryImages.length - 1)}
        onNext={() => setGalleryIndex(prev => prev < galleryImages.length - 1 ? prev + 1 : 0)}
      />
    </section>
  )
}

// Education & Certifications Section
function EducationSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const education = [
    {
      degree: 'Master of Science in Mechanical Engineering',
      school: 'University of New Haven',
      location: 'West Haven, CT',
      period: 'Jan 2024 – Dec 2025',
      gpa: '3.60',
      logo: '/university.jpg'
    },
    {
      degree: 'Bachelor of Technology in Mechanical Engineering',
      school: 'Sri Indu College of Engineering and Technology',
      location: 'India',
      period: 'Aug 2019 – May 2023',
      gpa: '3.8',
      logo: '/university.jpg'
    }
  ]

  const certifications = [
    {
      name: 'Six Sigma Green Belt',
      focus: 'Process Improvement',
      icon: TrendingUp
    },
    {
      name: 'Supply Chain Foundations',
      focus: 'Project Management & Cost Optimization',
      icon: ClipboardCheck
    }
  ]

  return (
    <section 
      ref={sectionRef}
      id="education" 
      className="py-24 lg:py-32 relative"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className={`text-center mb-16 reveal-up ${isVisible ? 'revealed' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Education & Certifications</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 mx-auto rounded-full" />
        </div>
        
        {/* Education */}
        <div className={`mb-16 reveal-up stagger-1 ${isVisible ? 'revealed' : ''}`}>
          <h3 className="text-2xl font-semibold text-white mb-8 flex items-center gap-3">
            <GraduationCap className="w-6 h-6 text-indigo-400" />
            Education
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {education.map((edu, index) => (
              <div key={index} className="glass-card rounded-2xl p-6 glow-border">
                <div className="flex items-start gap-4">
                  <img 
                    src={edu.logo} 
                    alt={edu.school}
                    className="w-14 h-14 rounded-lg object-contain bg-white/10 p-2"
                  />
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-white mb-1">{edu.degree}</h4>
                    <p className="text-indigo-400 font-medium">{edu.school}</p>
                    <div className="flex items-center gap-4 text-white/60 text-sm mt-2">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {edu.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {edu.location}
                      </span>
                    </div>
                    <Badge className="mt-3 bg-violet-500/20 text-violet-300 border border-violet-500/30">
                      GPA: {edu.gpa}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Certifications */}
        <div className={`reveal-up stagger-2 ${isVisible ? 'revealed' : ''}`}>
          <h3 className="text-2xl font-semibold text-white mb-8 flex items-center gap-3">
            <Award className="w-6 h-6 text-indigo-400" />
            Certifications
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="glass-card rounded-2xl p-6 glow-border flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-xl flex items-center justify-center">
                  <cert.icon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">{cert.name}</h4>
                  <p className="text-white/60">{cert.focus}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// Contact Section Component
function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section 
      ref={sectionRef}
      id="contact" 
      className="py-24 lg:py-32 relative"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className={`max-w-4xl mx-auto text-center reveal-up ${isVisible ? 'revealed' : ''}`}>
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 glass-card rounded-full px-6 py-3 mb-8">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="text-white font-medium">Open for full-time roles</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Let's Work Together
          </h2>
          
          <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
            I'm currently seeking opportunities in manufacturing engineering, mechanical design, 
            and product development. If you're looking for a dedicated engineer with hands-on 
            industrial experience, let's connect!
          </p>
          
          {/* Contact Info */}
          <div className={`grid md:grid-cols-3 gap-6 mb-16 reveal-up stagger-1 ${isVisible ? 'revealed' : ''}`}>
            <a href="mailto:ykant1@unh.newhaven.edu" className="glass-card rounded-2xl p-6 hover:bg-white/10 transition-colors group">
              <Mail className="w-8 h-8 text-indigo-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <p className="text-white/60 text-sm mb-1">Email</p>
              <p className="text-white font-medium text-sm">ykant1@unh.newhaven.edu</p>
            </a>
            <a href="tel:+12032024823" className="glass-card rounded-2xl p-6 hover:bg-white/10 transition-colors group">
              <Phone className="w-8 h-8 text-indigo-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <p className="text-white/60 text-sm mb-1">Phone</p>
              <p className="text-white font-medium">+1 (203) 202-4823</p>
            </a>
            <div className="glass-card rounded-2xl p-6">
              <MapPin className="w-8 h-8 text-indigo-400 mx-auto mb-3" />
              <p className="text-white/60 text-sm mb-1">Location</p>
              <p className="text-white font-medium">West Haven, CT</p>
            </div>
          </div>
          
          {/* Social Links */}
          <div className={`flex justify-center gap-6 reveal-up stagger-2 ${isVisible ? 'revealed' : ''}`}>
            <a 
              href="https://linkedin.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 glass-card rounded-full flex items-center justify-center text-white/60 hover:text-indigo-400 hover:scale-110 transition-all"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a 
              href="mailto:ykant1@unh.newhaven.edu"
              className="w-12 h-12 glass-card rounded-full flex items-center justify-center text-white/60 hover:text-indigo-400 hover:scale-110 transition-all"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="mt-24 pt-8 border-t border-white/10">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">
              © 2024 Yashwanth Kanthala. All rights reserved.
            </p>
            <p className="text-white/40 text-sm">
              Mechanical Engineer | Manufacturing & Design
            </p>
          </div>
        </div>
      </footer>
    </section>
  )
}

// Navigation Component
function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
      
      // Determine active section
      const sections = ['about', 'skills', 'experience', 'projects', 'education', 'contact']
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-background/80 backdrop-blur-xl border-b border-white/10' 
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="text-xl font-bold text-white font-serif">
            YK<span className="text-indigo-500">.</span>
          </a>
          
          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
                  activeSection === item.href.slice(1)
                    ? 'text-indigo-400 bg-indigo-500/10'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
          
          {/* CTA Button */}
          <a href="#contact">
            <Button 
              size="sm" 
              className="bg-indigo-500 hover:bg-indigo-600 text-white"
            >
              Hire Me
            </Button>
          </a>
        </div>
      </div>
    </nav>
  )
}

// Main App Component
function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>
    </div>
  )
}

export default App
