'use client';

import { motion } from 'framer-motion';
import { 
  Mic, 
  FileText, 
  Languages, 
  Upload, 
  Settings, 
  Download,
  Users,
  Building2,
  Headphones,
  Star,
  Check,
  ArrowRight,
  Play,
  Zap,
  Brain,
  Sparkles,
  Radio,
  Volume2,
  Globe,
  Clock,
  Target,
  TrendingUp
} from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0C0C] relative overflow-hidden">
      {/* Floating Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-[#90DDF0]/5 blur-xl"></div>
        <div className="absolute top-40 right-20 w-24 h-24 rounded-full bg-[#2C666E]/10 blur-lg"></div>
        <div className="absolute bottom-40 left-1/4 w-40 h-40 rounded-full bg-[#07393C]/5 blur-2xl"></div>
        <div className="absolute bottom-20 right-1/3 w-28 h-28 rounded-full bg-[#90DDF0]/8 blur-xl"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="text-2xl font-bold text-[#F0EDEE]">SeedGen AI</div>
          <div className="hidden md:flex space-x-8 text-[#F0EDEE]/80">
            <a href="#" className="hover:text-[#90DDF0] transition-colors">Features</a>
            <a href="#" className="hover:text-[#90DDF0] transition-colors">Pricing</a>
            <a href="#" className="hover:text-[#90DDF0] transition-colors">About</a>
            <a href="#" className="hover:text-[#90DDF0] transition-colors">Contact</a>
          </div>
          <button className="bg-[#90DDF0] text-[#0A0C0C] px-6 py-2 rounded-full font-semibold hover:bg-[#90DDF0]/90 transition-colors">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 px-6 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-[#F0EDEE] mb-6 leading-tight">
              AI Content Creation
              <br />
              <span className="text-[#90DDF0]">from the Future</span>
            </h1>
            <p className="text-xl text-[#F0EDEE]/80 mb-8 max-w-2xl mx-auto">
              Clone voices, transcribe videos, and dub content with studio-quality AI tools that work in minutes, not hours.
            </p>
          </motion.div>

          {/* Floating Action Elements */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <button className="bg-[#90DDF0] text-[#0A0C0C] px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition-transform flex items-center gap-2">
                <Play className="w-5 h-5" />
                Try Demo
              </button>
              <button className="border-2 border-[#2C666E] text-[#F0EDEE] px-8 py-4 rounded-full font-semibold text-lg hover:border-[#90DDF0] transition-colors">
                View Features
              </button>
            </div>

            {/* Central Visual Element */}
            <div className="relative mx-auto w-64 h-64 mb-16">
              <div className="absolute inset-0 rounded-full border-2 border-[#2C666E]/30"></div>
              <div className="absolute inset-4 rounded-full border border-[#2C666E]/20"></div>
              <div className="absolute inset-8 rounded-full bg-[#07393C] flex items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-[#90DDF0] flex items-center justify-center">
                  <Brain className="w-12 h-12 text-[#0A0C0C]" />
                </div>
              </div>
              
              {/* Floating Icons */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0"
              >
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-[#2C666E] rounded-full flex items-center justify-center">
                  <Mic className="w-6 h-6 text-[#F0EDEE]" />
                </div>
                <div className="absolute top-1/2 -right-4 transform -translate-y-1/2 w-12 h-12 bg-[#07393C] rounded-full flex items-center justify-center">
                  <FileText className="w-6 h-6 text-[#90DDF0]" />
                </div>
                <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-[#90DDF0] rounded-full flex items-center justify-center">
                  <Languages className="w-6 h-6 text-[#0A0C0C]" />
                </div>
                <div className="absolute top-1/2 -left-4 transform -translate-y-1/2 w-12 h-12 bg-[#2C666E] rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-[#F0EDEE]" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Product Showcase Cards */}
      <section className="relative z-10 px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#F0EDEE] mb-4">Voice Cloning</h2>
            <p className="text-[#F0EDEE]/80 text-lg">Create perfect voice replicas for any content</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
            {/* Main Feature Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-2 bg-[#07393C] rounded-3xl p-8 border border-[#2C666E]/30 relative overflow-hidden"
            >
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-[#90DDF0] rounded-xl flex items-center justify-center">
                    <Radio className="w-6 h-6 text-[#0A0C0C]" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-[#F0EDEE]">Neural Voice Synthesis</h3>
                    <p className="text-[#F0EDEE]/70">Advanced AI voice cloning technology</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-[#0A0C0C]/50 rounded-xl p-4">
                    <Volume2 className="w-8 h-8 text-[#90DDF0] mb-2" />
                    <p className="text-[#F0EDEE] font-semibold">99.9% Accuracy</p>
                    <p className="text-[#F0EDEE]/70 text-sm">Indistinguishable from original</p>
                  </div>
                  <div className="bg-[#0A0C0C]/50 rounded-xl p-4">
                    <Clock className="w-8 h-8 text-[#90DDF0] mb-2" />
                    <p className="text-[#F0EDEE] font-semibold">5 Min Setup</p>
                    <p className="text-[#F0EDEE]/70 text-sm">Quick voice training</p>
                  </div>
                </div>

                <button className="bg-[#90DDF0] text-[#0A0C0C] px-6 py-3 rounded-full font-semibold hover:scale-105 transition-transform">
                  Try Voice Cloning
                </button>
              </div>
              
              <div className="absolute top-4 right-4 w-32 h-32 bg-[#90DDF0]/10 rounded-full blur-xl"></div>
            </motion.div>

            {/* Side Cards */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="bg-[#2C666E] rounded-2xl p-6 border border-[#90DDF0]/20"
              >
                <Target className="w-10 h-10 text-[#90DDF0] mb-4" />
                <h4 className="text-lg font-semibold text-[#F0EDEE] mb-2">Precision Control</h4>
                <p className="text-[#F0EDEE]/70 text-sm">Fine-tune voice characteristics with advanced parameters</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-[#0A0C0C] rounded-2xl p-6 border border-[#2C666E]/30"
              >
                <Globe className="w-10 h-10 text-[#90DDF0] mb-4" />
                <h4 className="text-lg font-semibold text-[#F0EDEE] mb-2">Multi-Language</h4>
                <p className="text-[#F0EDEE]/70 text-sm">Support for 40+ languages and accents</p>
              </motion.div>
            </div>
          </div>

          {/* Video Transcription Section */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#F0EDEE] mb-4">Smart Transcription</h2>
            <p className="text-[#F0EDEE]/80 text-lg">AI-powered video to text conversion</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-[#07393C] rounded-2xl p-6 border border-[#2C666E]/30"
            >
              <FileText className="w-12 h-12 text-[#90DDF0] mb-4" />
              <h4 className="text-xl font-semibold text-[#F0EDEE] mb-2">Auto Transcribe</h4>
              <p className="text-[#F0EDEE]/70 mb-4">Instant video to text conversion with 98% accuracy</p>
              <div className="bg-[#0A0C0C]/50 rounded-lg p-3">
                <div className="flex items-center gap-2 text-[#90DDF0] text-sm">
                  <div className="w-2 h-2 bg-[#90DDF0] rounded-full animate-pulse"></div>
                  Processing...
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-[#2C666E] rounded-2xl p-6 border border-[#90DDF0]/20"
            >
              <Zap className="w-12 h-12 text-[#90DDF0] mb-4" />
              <h4 className="text-xl font-semibold text-[#F0EDEE] mb-2">Real-time</h4>
              <p className="text-[#F0EDEE]/70 mb-4">Live transcription as you record or upload</p>
              <div className="space-y-2">
                <div className="h-2 bg-[#0A0C0C]/30 rounded-full overflow-hidden">
                  <div className="h-full w-3/4 bg-[#90DDF0] rounded-full"></div>
                </div>
                <p className="text-[#F0EDEE]/70 text-xs">75% complete</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-[#0A0C0C] rounded-2xl p-6 border border-[#2C666E]/30"
            >
              <Settings className="w-12 h-12 text-[#90DDF0] mb-4" />
              <h4 className="text-xl font-semibold text-[#F0EDEE] mb-2">Smart Edit</h4>
              <p className="text-[#F0EDEE]/70 mb-4">Auto-formatting and punctuation correction</p>
              <div className="flex gap-2">
                <div className="w-3 h-3 bg-[#90DDF0] rounded-full"></div>
                <div className="w-3 h-3 bg-[#2C666E] rounded-full"></div>
                <div className="w-3 h-3 bg-[#07393C] rounded-full"></div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-[#07393C] rounded-2xl p-6 border border-[#2C666E]/30"
            >
              <TrendingUp className="w-12 h-12 text-[#90DDF0] mb-4" />
              <h4 className="text-xl font-semibold text-[#F0EDEE] mb-2">Analytics</h4>
              <p className="text-[#F0EDEE]/70 mb-4">Track performance and engagement metrics</p>
              <div className="grid grid-cols-3 gap-1">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div key={i} className={`h-6 rounded ${i % 3 === 0 ? 'bg-[#90DDF0]' : i % 3 === 1 ? 'bg-[#2C666E]' : 'bg-[#0A0C0C]/50'}`}></div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* AI Dubbing Section */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#F0EDEE] mb-4">AI Dubbing</h2>
            <p className="text-[#F0EDEE]/80 text-lg">Seamless multi-language content localization</p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[#2C666E] rounded-3xl p-8 border border-[#90DDF0]/20 relative overflow-hidden mb-20"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <Languages className="w-16 h-16 text-[#90DDF0] mb-6" />
                <h3 className="text-3xl font-bold text-[#F0EDEE] mb-4">Global Reach</h3>
                <p className="text-[#F0EDEE]/80 text-lg mb-6">
                  Transform your content for international audiences with natural-sounding AI dubbing in 40+ languages.
                </p>
                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-[#90DDF0]" />
                    <span className="text-[#F0EDEE]">Voice matching technology</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-[#90DDF0]" />
                    <span className="text-[#F0EDEE]">Lip-sync optimization</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-[#90DDF0]" />
                    <span className="text-[#F0EDEE]">Cultural adaptation</span>
                  </div>
                </div>
                <button className="bg-[#90DDF0] text-[#0A0C0C] px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition-transform">
                  Start Dubbing
                </button>
              </div>
              
              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#0A0C0C]/50 rounded-xl p-4 text-center">
                    <div className="w-12 h-12 bg-[#90DDF0] rounded-full mx-auto mb-2 flex items-center justify-center">
                      <span className="text-[#0A0C0C] font-bold">EN</span>
                    </div>
                    <p className="text-[#F0EDEE] text-sm">English</p>
                  </div>
                  <div className="bg-[#0A0C0C]/50 rounded-xl p-4 text-center">
                    <div className="w-12 h-12 bg-[#07393C] rounded-full mx-auto mb-2 flex items-center justify-center">
                      <span className="text-[#F0EDEE] font-bold">ES</span>
                    </div>
                    <p className="text-[#F0EDEE] text-sm">Spanish</p>
                  </div>
                  <div className="bg-[#0A0C0C]/50 rounded-xl p-4 text-center">
                    <div className="w-12 h-12 bg-[#2C666E] rounded-full mx-auto mb-2 flex items-center justify-center">
                      <span className="text-[#F0EDEE] font-bold">FR</span>
                    </div>
                    <p className="text-[#F0EDEE] text-sm">French</p>
                  </div>
                  <div className="bg-[#0A0C0C]/50 rounded-xl p-4 text-center">
                    <div className="w-12 h-12 bg-[#90DDF0] rounded-full mx-auto mb-2 flex items-center justify-center">
                      <span className="text-[#0A0C0C] font-bold">DE</span>
                    </div>
                    <p className="text-[#F0EDEE] text-sm">German</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#90DDF0]/5 rounded-full blur-2xl"></div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 px-6 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#F0EDEE] mb-6">
              Ready to Transform Your Content?
            </h2>
            <p className="text-xl text-[#F0EDEE]/80 mb-8">
              Join thousands of creators using AI to scale their content production
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-[#90DDF0] text-[#0A0C0C] px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition-transform">
                Start Free Trial
              </button>
              <button className="border-2 border-[#2C666E] text-[#F0EDEE] px-8 py-4 rounded-full font-semibold text-lg hover:border-[#90DDF0] transition-colors">
                Schedule Demo
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#2C666E]/30 px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <h4 className="text-[#90DDF0] font-semibold mb-4 uppercase tracking-wider text-sm">Product</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-[#F0EDEE]/70 hover:text-[#90DDF0] transition-colors">Voice Cloning</a></li>
                <li><a href="#" className="text-[#F0EDEE]/70 hover:text-[#90DDF0] transition-colors">Transcription</a></li>
                <li><a href="#" className="text-[#F0EDEE]/70 hover:text-[#90DDF0] transition-colors">AI Dubbing</a></li>
                <li><a href="#" className="text-[#F0EDEE]/70 hover:text-[#90DDF0] transition-colors">API Access</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-[#90DDF0] font-semibold mb-4 uppercase tracking-wider text-sm">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-[#F0EDEE]/70 hover:text-[#90DDF0] transition-colors">About</a></li>
                <li><a href="#" className="text-[#F0EDEE]/70 hover:text-[#90DDF0] transition-colors">Careers</a></li>
                <li><a href="#" className="text-[#F0EDEE]/70 hover:text-[#90DDF0] transition-colors">Press</a></li>
                <li><a href="#" className="text-[#F0EDEE]/70 hover:text-[#90DDF0] transition-colors">Partners</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-[#90DDF0] font-semibold mb-4 uppercase tracking-wider text-sm">Support</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-[#F0EDEE]/70 hover:text-[#90DDF0] transition-colors">Help Center</a></li>
                <li><a href="#" className="text-[#F0EDEE]/70 hover:text-[#90DDF0] transition-colors">Community</a></li>
                <li><a href="#" className="text-[#F0EDEE]/70 hover:text-[#90DDF0] transition-colors">Status</a></li>
                <li><a href="#" className="text-[#F0EDEE]/70 hover:text-[#90DDF0] transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-[#90DDF0] font-semibold mb-4 uppercase tracking-wider text-sm">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-[#F0EDEE]/70 hover:text-[#90DDF0] transition-colors">Privacy</a></li>
                <li><a href="#" className="text-[#F0EDEE]/70 hover:text-[#90DDF0] transition-colors">Terms</a></li>
                <li><a href="#" className="text-[#F0EDEE]/70 hover:text-[#90DDF0] transition-colors">Security</a></li>
                <li><a href="#" className="text-[#F0EDEE]/70 hover:text-[#90DDF0] transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-[#2C666E]/30 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="text-2xl font-bold text-[#F0EDEE] mb-4 md:mb-0">SeedGen AI</div>
            <p className="text-[#F0EDEE]/70">© 2025 SeedGen AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}