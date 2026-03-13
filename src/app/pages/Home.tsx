import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import {
  Bot,
  Zap,
  BarChart3,
  Users,
  MessageSquare,
  Database,
  ArrowRight,
  CheckCircle,
  Play,
  Sparkles,
  Network,
  Mail,
  Slack,
  Globe,
} from "lucide-react";

export function Home() {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [count3, setCount3] = useState(0);

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  // Animated counter
  const useCounter = (target: number, inView: boolean) => {
    const [count, setCount] = useState(0);
    useEffect(() => {
      if (!inView) return;
      let start = 0;
      const duration = 2000;
      const increment = target / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }, [inView, target]);
    return count;
  };

  return (
    <div className="relative bg-[#050505] text-white overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          style={{ y: backgroundY }}
          className="absolute inset-0 opacity-30"
        >
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>
        </motion.div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#050505]/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                <Sparkles size={20} />
              </div>
              <span className="text-xl font-bold">EnvisionXAI</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-400 hover:text-white transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="text-gray-400 hover:text-white transition-colors">
                How It Works
              </a>
              <a href="#case-studies" className="text-gray-400 hover:text-white transition-colors">
                Case Studies
              </a>
              <button className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all">
                Book Demo
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center pt-20">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-block px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full mb-6"
              >
                <span className="text-blue-400 text-sm">🚀 Next-Gen AI Automation</span>
              </motion.div>
              
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  AI Agents
                </span>
                <br />
                That Run Your Business
              </h1>
              
              <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                Custom AI agents that automate sales, support, and workflows. 
                Deploy intelligent automation in minutes, not months.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg font-semibold flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-blue-500/50 transition-shadow"
                >
                  Book Demo
                  <ArrowRight size={20} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white/5 border border-white/10 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-white/10 transition-colors backdrop-blur-sm"
                >
                  <Play size={20} />
                  See How It Works
                </motion.button>
              </div>
            </motion.div>

            {/* Right Side - Animated AI Visualization */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <div className="relative aspect-square">
                {/* Central AI Core */}
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full blur-xl opacity-60"
                />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center">
                  <Bot size={40} className="text-white" />
                </div>

                {/* Orbiting Modules */}
                {[
                  { icon: Users, label: "Sales", angle: 0, color: "from-blue-500 to-cyan-500" },
                  { icon: MessageSquare, label: "Support", angle: 90, color: "from-purple-500 to-pink-500" },
                  { icon: Database, label: "CRM", angle: 180, color: "from-cyan-500 to-blue-500" },
                  { icon: BarChart3, label: "Analytics", angle: 270, color: "from-pink-500 to-purple-500" },
                ].map((module, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      rotate: [module.angle, module.angle + 360],
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute top-1/2 left-1/2 w-full h-full"
                    style={{ transformOrigin: "50% 50%" }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className={`absolute -top-8 left-1/2 -translate-x-1/2 p-4 bg-gradient-to-br ${module.color} rounded-xl backdrop-blur-sm cursor-pointer group`}
                    >
                      <module.icon size={24} className="text-white" />
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        whileHover={{ opacity: 1, y: -5 }}
                        className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black/80 px-3 py-1 rounded text-xs whitespace-nowrap"
                      >
                        {module.label}
                      </motion.div>
                    </motion.div>
                  </motion.div>
                ))}

                {/* Connection Lines */}
                <svg className="absolute inset-0 w-full h-full">
                  {[0, 90, 180, 270].map((angle, i) => (
                    <motion.line
                      key={i}
                      x1="50%"
                      y1="50%"
                      x2={`${50 + 40 * Math.cos((angle * Math.PI) / 180)}%`}
                      y2={`${50 + 40 * Math.sin((angle * Math.PI) / 180)}%`}
                      stroke="url(#gradient)"
                      strokeWidth="2"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.5 }}
                      transition={{
                        duration: 2,
                        delay: i * 0.2,
                        repeat: Infinity,
                        repeatType: "reverse",
                      }}
                    />
                  ))}
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#60A5FA" stopOpacity="0" />
                      <stop offset="50%" stopColor="#A78BFA" stopOpacity="1" />
                      <stop offset="100%" stopColor="#60A5FA" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <TrustSection />

      {/* Problem Section */}
      <ProblemSection />

      {/* Solution Section */}
      <SolutionSection />

      {/* Use Cases */}
      <UseCasesSection />

      {/* How It Works */}
      <HowItWorksSection />

      {/* Product Interface */}
      <ProductInterfaceSection />

      {/* Performance Metrics */}
      <PerformanceSection />

      {/* Case Studies */}
      <CaseStudiesSection />

      {/* Technology & Integrations */}
      <TechnologySection />

      {/* Final CTA */}
      <FinalCTASection />

      {/* Footer */}
      <Footer />
    </div>
  );
}

// Trust Section Component
function TrustSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="relative py-20 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-gray-400 text-sm uppercase tracking-wider mb-8">
            Trusted by innovative companies worldwide
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-50">
            {[1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                className="h-12 bg-white/5 rounded-lg flex items-center justify-center"
              >
                <span className="text-gray-500 font-semibold">Company {i}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { value: "10M+", label: "Requests Processed" },
            { value: "500+", label: "AI Agents Deployed" },
            { value: "2M+", label: "Conversations Automated" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.2 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Problem Section Component
function ProblemSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const problems = [
    {
      icon: Users,
      title: "Manual Support",
      description: "Teams overwhelmed with repetitive customer inquiries, slow response times.",
    },
    {
      icon: MessageSquare,
      title: "Manual Lead Qualification",
      description: "Sales reps spending hours qualifying leads that could be automated.",
    },
    {
      icon: Zap,
      title: "Manual Workflows",
      description: "Inefficient processes eating up valuable time and resources.",
    },
  ];

  return (
    <section ref={ref} className="relative py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Business operations are{" "}
            <span className="text-red-400">still manual</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            While technology advances, most businesses still rely on manual processes
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {problems.map((problem, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.2 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:border-red-500/50 transition-all cursor-pointer group"
            >
              <div className="w-16 h-16 bg-red-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-red-500/20 transition-colors">
                <problem.icon size={32} className="text-red-400" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">{problem.title}</h3>
              <p className="text-gray-400">{problem.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Solution Section Component
function SolutionSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="relative py-32 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              AI Agents
            </span>{" "}
            Handle It For You
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Intelligent automation that works 24/7 to scale your business
          </p>
        </motion.div>

        {/* AI Workflow Diagram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="relative"
        >
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            {[
              { label: "Customer", icon: Users, color: "from-cyan-500 to-blue-500" },
              { label: "AI Agent", icon: Bot, color: "from-blue-500 to-purple-500" },
              { label: "CRM", icon: Database, color: "from-purple-500 to-pink-500" },
              { label: "Action", icon: Zap, color: "from-pink-500 to-red-500" },
            ].map((step, i) => (
              <div key={i} className="flex items-center gap-8">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.2 }}
                  className="group relative"
                >
                  <div className={`w-24 h-24 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center cursor-pointer hover:shadow-2xl hover:shadow-blue-500/50 transition-all`}>
                    <step.icon size={40} className="text-white" />
                  </div>
                  <p className="text-center mt-4 font-semibold">{step.label}</p>
                  
                  {/* Tooltip */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute -bottom-20 left-1/2 -translate-x-1/2 bg-black/90 px-4 py-2 rounded-lg text-sm whitespace-nowrap hidden group-hover:block"
                  >
                    Processing step {i + 1}
                  </motion.div>
                </motion.div>
                
                {i < 3 && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={isInView ? { scaleX: 1 } : {}}
                    transition={{ delay: 0.5 + i * 0.2 }}
                    className="hidden md:block w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 origin-left"
                  >
                    <motion.div
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="h-full w-8 bg-white/50 blur-sm"
                    />
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Use Cases Section
function UseCasesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const useCases = [
    {
      title: "AI Sales Agent",
      description: "Qualify leads, schedule meetings, and follow up automatically",
      icon: Users,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "AI Support Agent",
      description: "Handle customer inquiries 24/7 with intelligent responses",
      icon: MessageSquare,
      gradient: "from-purple-500 to-pink-500",
    },
    {
      title: "AI Operations Agent",
      description: "Automate workflows, data entry, and process management",
      icon: Zap,
      gradient: "from-cyan-500 to-blue-500",
    },
    {
      title: "AI Data Assistant",
      description: "Analyze data, generate insights, and create reports",
      icon: BarChart3,
      gradient: "from-pink-500 to-red-500",
    },
  ];

  return (
    <section id="features" ref={ref} className="relative py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            AI Agents for Every Business Need
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Deploy specialized AI agents that understand your business context
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {useCases.map((useCase, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="group relative p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 transition-all cursor-pointer overflow-hidden"
            >
              {/* Background Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${useCase.gradient} opacity-0 group-hover:opacity-10 transition-opacity blur-xl`} />
              
              <div className="relative">
                <div className={`w-16 h-16 bg-gradient-to-br ${useCase.gradient} rounded-xl flex items-center justify-center mb-6`}>
                  <useCase.icon size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">{useCase.title}</h3>
                <p className="text-gray-400 mb-6">{useCase.description}</p>
                
                {/* Mini Preview Animation */}
                <div className="h-32 bg-black/30 rounded-lg p-4 border border-white/5">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-xs text-gray-500">Active</span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 bg-white/10 rounded w-3/4" />
                    <div className="h-2 bg-white/10 rounded w-1/2" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// How It Works Section
function HowItWorksSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const steps = [
    {
      number: "01",
      title: "Connect Your Data",
      description: "Integrate your existing systems, databases, and tools in minutes",
      icon: Database,
    },
    {
      number: "02",
      title: "Train Your AI Agent",
      description: "Customize behavior, responses, and workflows to match your needs",
      icon: Bot,
    },
    {
      number: "03",
      title: "Deploy Automation",
      description: "Launch your AI agent and watch it handle tasks 24/7",
      icon: Zap,
    },
  ];

  return (
    <section id="how-it-works" ref={ref} className="relative py-32 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Deploy in Three Simple Steps
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            From setup to automation in minutes, not months
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connection Lines */}
          <div className="hidden md:block absolute top-1/4 left-0 right-0 h-1">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.5, duration: 1 }}
              className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 origin-left"
            />
          </div>

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.2 }}
              className="relative"
            >
              {/* Step Number Circle */}
              <div className="relative mb-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.2, type: "spring" }}
                  className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center relative z-10"
                >
                  <span className="text-2xl font-bold">{step.number}</span>
                </motion.div>
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full blur-xl"
                />
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-white/5 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <step.icon size={32} className="text-blue-400" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Product Interface Section
function ProductInterfaceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [messages, setMessages] = useState([
    { type: "user", text: "What's our sales performance this month?" },
  ]);

  useEffect(() => {
    if (isInView && messages.length === 1) {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            type: "ai",
            text: "Revenue is up 23% compared to last month. You've closed 47 deals worth $234K. Top performer is Sarah with 12 deals. Would you like a detailed breakdown?",
          },
        ]);
      }, 1500);
    }
  }, [isInView, messages.length]);

  return (
    <section ref={ref} className="relative py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Intelligent Conversations
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            AI agents that understand context and deliver accurate responses
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl"
        >
          {/* Chat Header */}
          <div className="flex items-center gap-3 pb-6 border-b border-white/10 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
              <Bot size={20} />
            </div>
            <div>
              <div className="font-semibold">AI Sales Agent</div>
              <div className="text-xs text-gray-400 flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                Active
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="space-y-4 min-h-[300px]">
            {messages.map((message, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.3 }}
                className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] p-4 rounded-2xl ${
                    message.type === "user"
                      ? "bg-gradient-to-r from-blue-500 to-purple-500"
                      : "bg-white/5 border border-white/10"
                  }`}
                >
                  {message.text}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Input */}
          <div className="mt-6 flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
            <input
              type="text"
              placeholder="Ask your AI agent..."
              className="flex-1 bg-transparent outline-none"
            />
            <button className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg">
              <ArrowRight size={20} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Performance Section
function PerformanceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const metrics = [
    { value: 80, label: "Automated Responses", suffix: "%" },
    { value: 5, label: "Faster Lead Qualification", suffix: "x" },
    { value: 24, label: "AI Operations", suffix: "/7" },
  ];

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(to right, rgba(96, 165, 250, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(96, 165, 250, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Performance That Speaks for Itself
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Real results from businesses that deployed AI agents
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {metrics.map((metric, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.2 }}
              className="relative p-8 bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl text-center group hover:border-blue-500/50 transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
              <div className="relative">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.2 }}
                  className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4"
                >
                  <CountUpAnimation target={metric.value} inView={isInView} />
                  {metric.suffix}
                </motion.div>
                <div className="text-gray-400 text-lg">{metric.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Count Up Animation Component
function CountUpAnimation({ target, inView }: { target: number; inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <>{count}</>;
}

// Case Studies Section
function CaseStudiesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="case-studies" ref={ref} className="relative py-32 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Real Results from Real Businesses
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            See how companies transformed their operations with AI agents
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-12"
        >
          <div>
            <div className="inline-block px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full mb-6">
              <span className="text-blue-400 text-sm">Case Study</span>
            </div>
            <h3 className="text-3xl font-bold mb-6">
              TechCorp Reduced Response Time by 65%
            </h3>
            <p className="text-gray-400 mb-8 text-lg">
              A leading SaaS company deployed our AI Support Agent to handle customer inquiries. 
              Within 30 days, they saw dramatic improvements in customer satisfaction and team efficiency.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              {[
                { label: "Response Time", value: "-65%" },
                { label: "Customer Satisfaction", value: "+40%" },
                { label: "Team Capacity", value: "+3x" },
                { label: "Cost Savings", value: "$50K/mo" },
              ].map((stat, i) => (
                <div key={i} className="p-4 bg-white/5 rounded-xl border border-white/5">
                  <div className="text-2xl font-bold text-blue-400 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>

            <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg font-semibold hover:shadow-xl hover:shadow-blue-500/50 transition-all">
              Read Full Case Study
            </button>
          </div>

          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-3xl p-8 border border-white/10">
              {/* Before/After Visualization */}
              <div className="h-full flex flex-col justify-around">
                <div className="space-y-4">
                  <div className="text-sm text-gray-400 uppercase tracking-wider">Before</div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-8 bg-red-500/30 rounded"></div>
                    <span className="text-red-400 font-semibold">8h avg</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="text-sm text-gray-400 uppercase tracking-wider">After</div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-8 bg-green-500/30 rounded w-1/3"></div>
                    <span className="text-green-400 font-semibold">2.8h avg</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Technology Section
function TechnologySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const integrations = [
    { name: "Slack", icon: Slack },
    { name: "Email", icon: Mail },
    { name: "CRM", icon: Database },
    { name: "APIs", icon: Network },
    { name: "Web", icon: Globe },
    { name: "Analytics", icon: BarChart3 },
  ];

  return (
    <section ref={ref} className="relative py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Integrates with Your Stack
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Connect to your existing tools and platforms seamlessly
          </p>
        </motion.div>

        <div className="relative">
          {/* Center AI Core */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center z-10"
          >
            <Bot size={48} className="text-white" />
          </motion.div>

          {/* Integration Icons */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 relative z-0 py-32">
            {integrations.map((integration, i) => {
              const angle = (i / integrations.length) * 2 * Math.PI;
              const radius = 200;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  className="relative"
                >
                  <div className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:border-blue-500/50 transition-all cursor-pointer group">
                    <integration.icon size={32} className="text-blue-400 mb-3 mx-auto" />
                    <div className="text-center font-semibold">{integration.name}</div>
                    
                    {/* Connection Line */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none -z-10">
                      <motion.line
                        x1="50%"
                        y1="50%"
                        x2="50%"
                        y2="0%"
                        stroke="rgba(96, 165, 250, 0.2)"
                        strokeWidth="2"
                        initial={{ pathLength: 0 }}
                        animate={isInView ? { pathLength: 1 } : {}}
                        transition={{ delay: 0.8 + i * 0.1, duration: 0.5 }}
                      />
                    </svg>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// Final CTA Section
function FinalCTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Large Glowing Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Build Your{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              AI Workforce
            </span>
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Deploy custom AI agents for your business. Start automating today.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl font-semibold text-lg flex items-center gap-3 mx-auto hover:shadow-2xl hover:shadow-blue-500/50 transition-all"
          >
            Start AI Automation
            <ArrowRight size={24} />
          </motion.button>

          <p className="mt-6 text-sm text-gray-500">
            No credit card required • 14-day free trial • Cancel anytime
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-gradient-to-b from-transparent to-black/50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                <Sparkles size={20} />
              </div>
              <span className="text-xl font-bold">EnvisionXAI</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Leading AI-automation company based in Russia, transforming businesses 
              through intelligent AI agents and automation solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="text-gray-400 hover:text-white transition-colors">Features</a></li>
              <li><a href="#how-it-works" className="text-gray-400 hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#case-studies" className="text-gray-400 hover:text-white transition-colors">Case Studies</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Pricing</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2026 EnvisionXAI. All rights reserved.
          </p>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Twitter
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              LinkedIn
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
