'use client'

import { ArrowRight, BookOpen, Target, Zap, Clock, Flame, BarChart3, FileText } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background to-background overflow-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border/30 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="StayFocus Logo"
              width={48}
              height={48}
              className="rounded-xl"
            />
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              StayFocus
            </span>
          </div>
          <Link
            href="https://play.google.com/store"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2"
          >
            Download App
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-balance leading-tight">
                Focus on{' '}
                <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  What Matters
                </span>
              </h1>
              <p className="text-xl text-foreground/70 text-balance leading-relaxed">
                Your distraction-free study platform. Curated content for JEE, NEET, Boards, UPSC, and general studies. Learn from the best, achieve your goals.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="https://play.google.com/store"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-lg bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-bold text-lg hover:shadow-lg hover:shadow-primary/50 transition-all flex items-center justify-center gap-2 group"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 13.5v8.25A2.25 2.25 0 0 0 5.25 24h13.5A2.25 2.25 0 0 0 21 21.75V13.5M3 3h18M3 8.25h18" />
                </svg>
                Download from Play Store
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="px-8 py-4 rounded-lg border-2 border-primary/40 text-foreground font-bold hover:border-primary/80 hover:bg-primary/10 transition-colors">
                Learn More
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="space-y-2">
                <p className="text-primary font-bold text-2xl">10K+</p>
                <p className="text-foreground/60 text-sm">Study Videos</p>
              </div>
              <div className="space-y-2">
                <p className="text-primary font-bold text-2xl">100K+</p>
                <p className="text-foreground/60 text-sm">Active Learners</p>
              </div>
            </div>
          </div>

          {/* Right Side - Logo/Visual */}
          <div className="relative hidden md:block">
            <div className="relative w-full aspect-square flex items-center justify-center">
              {/* Animated background circles */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background rounded-2xl blur-3xl"></div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
              </div>
              
              {/* Logo Image */}
              <div className="relative z-10">
                <Image
                  src="/logo.png"
                  alt="StayFocus - Focus on Learning"
                  width={400}
                  height={400}
                  className="w-full h-full object-contain drop-shadow-2xl"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Why Choose StayFocus?</h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            The only study platform built with your success in mind—not distractions
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Feature 1 */}
          <div className="group p-8 rounded-2xl border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">Exam-Focused Content</h3>
            <p className="text-foreground/60">
              Curated videos specifically designed for JEE, NEET, Boards, UPSC and other competitive exams.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="group p-8 rounded-2xl border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
              <FileText className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">Full-Length Videos Only</h3>
            <p className="text-foreground/60">
              No shorts. No quick dopamine hits. Only comprehensive, in-depth educational content that truly teaches.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="group p-8 rounded-2xl border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">No Endless Scrolling</h3>
            <p className="text-foreground/60">
              Intentional design that respects your time. No algorithmic rabbit holes—just focused learning sessions.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="group p-8 rounded-2xl border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
              <Clock className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">Pomodoro Technique Built-in</h3>
            <p className="text-foreground/60">
              Study smarter with integrated Pomodoro timers. 25 minutes of focused learning with scheduled breaks.
            </p>
          </div>

          {/* Feature 5 */}
          <div className="group p-8 rounded-2xl border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
              <Flame className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">Daily Streak Rewards</h3>
            <p className="text-foreground/60">
              Build consistency and maintain momentum with daily study streaks. Watch your dedication grow.
            </p>
          </div>

          {/* Feature 6 */}
          <div className="group p-8 rounded-2xl border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
              <BookOpen className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">Quality Teachers</h3>
            <p className="text-foreground/60">
              Learn from experienced educators and subject matter experts with proven track records in exam success.
            </p>
          </div>
        </div>
      </section>

      {/* Exam Categories Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Prepare for Your Goals</h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Comprehensive preparation for multiple exams and courses
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['JEE Main', 'JEE Advanced', 'NEET', 'UPSC', '12th Boards', '10th Boards', 'CAT', 'Foundation'].map((exam) => (
            <div
              key={exam}
              className="p-6 rounded-xl border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all text-center group cursor-pointer"
            >
              <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                {exam}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <div className="relative rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 to-background p-12 text-center">
          <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-3xl -z-10"></div>
          
          <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Learning?</h2>
          <p className="text-foreground/70 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of students who have already improved their exam performance with StayFocus.
          </p>
          
          <Link
            href="https://play.google.com/store"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 rounded-xl bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-bold text-lg hover:shadow-2xl hover:shadow-primary/50 transition-all hover:scale-105"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 13.5v8.25A2.25 2.25 0 0 0 5.25 24h13.5A2.25 2.25 0 0 0 21 21.75V13.5M3 3h18M3 8.25h18" />
            </svg>
            Download on Google Play Store
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/30 bg-background/50 backdrop-blur-sm mt-20">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Image
                  src="/logo.png"
                  alt="StayFocus"
                  width={32}
                  height={32}
                  className="rounded-lg"
                />
                <span className="font-bold text-lg">StayFocus</span>
              </div>
              <p className="text-foreground/60 text-sm">
                Focus on what matters. Your journey to exam success starts here.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Exams</h4>
              <ul className="space-y-2 text-foreground/60 text-sm">
                <li><a href="#" className="hover:text-primary transition-colors">JEE</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">NEET</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Boards</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">UPSC</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-foreground/60 text-sm">
                <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-foreground/60 text-sm">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border/30 pt-8 flex flex-col md:flex-row justify-between items-center text-foreground/60 text-sm">
            <p>&copy; 2024 StayFocus. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-primary transition-colors">Twitter</a>
              <a href="#" className="hover:text-primary transition-colors">Instagram</a>
              <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
