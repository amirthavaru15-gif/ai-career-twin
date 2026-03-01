'use client'

import { Logo } from './logo'
import { Button } from '@/components/ui/button'
import {
  LayoutDashboard,
  TrendingUp,
  FileText,
  Target,
  Brain,
  Video,
  BookOpen,
  Users,
  Settings,
  LogOut,
  Zap,
  MessageCircle,
  Award,
  Shield,
  BarChart3,
  AlertCircle,
  Cpu,
} from 'lucide-react'

interface SidebarProps {
  currentPage: string
  setCurrentPage: (page: string) => void
}

export function Sidebar({ currentPage, setCurrentPage }: SidebarProps) {
  const studentMenuItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'career-twin', label: 'Career Twin', icon: Brain },
    { id: 'skill-gap', label: 'Skill Gap', icon: TrendingUp },
    { id: 'resume', label: 'Resume Analysis', icon: FileText },
    { id: 'placement-simulation', label: 'Placement Simulation', icon: Cpu },
    { id: 'placement', label: 'Placement Probability', icon: Target },
    { id: 'interview', label: 'Mock Interview', icon: Video },
    { id: 'roadmap', label: 'Learning Roadmap', icon: BookOpen },
    { id: 'skill-roi', label: 'Skill ROI', icon: BarChart3 },
    { id: 'failure-recovery', label: 'Recovery Plan', icon: AlertCircle },
    { id: 'mentor', label: 'AI Mentor', icon: MessageCircle },
    { id: 'passport', label: 'Skill Passport', icon: Award },
    { id: 'peer-benchmark', label: 'Peer Benchmark', icon: Users },
    { id: 'bias-test', label: 'Ethical AI Test', icon: Shield },
  ]

  const adminMenuItems = [
    { id: 'recruiter', label: 'Recruiter Dashboard', icon: Users },
    { id: 'admin', label: 'Admin Dashboard', icon: Settings },
  ]

  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border p-6 flex flex-col h-screen overflow-y-auto">
      {/* Logo */}
      <div className="mb-8">
        <Logo />
      </div>

      {/* Student Section */}
      <div className="mb-8">
        <h3 className="text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider mb-3">
          Student Tools
        </h3>
        <nav className="space-y-1">
          {studentMenuItems.map((item) => {
            const Icon = item.icon
            return (
              <Button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                variant={currentPage === item.id ? 'default' : 'ghost'}
                className={`w-full justify-start gap-2 ${
                  currentPage === item.id
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm">{item.label}</span>
              </Button>
            )
          })}
        </nav>
      </div>

      {/* Admin Section */}
      <div className="mb-8">
        <h3 className="text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider mb-3">
          Admin Tools
        </h3>
        <nav className="space-y-1">
          {adminMenuItems.map((item) => {
            const Icon = item.icon
            return (
              <Button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                variant={currentPage === item.id ? 'default' : 'ghost'}
                className={`w-full justify-start gap-2 ${
                  currentPage === item.id
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm">{item.label}</span>
              </Button>
            )
          })}
        </nav>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Bottom Actions */}
      <div className="space-y-2 pt-4 border-t border-sidebar-border">
        <Button
          variant="ghost"
          className="w-full justify-start gap-2 text-sidebar-foreground hover:bg-sidebar-accent/10"
        >
          <Zap className="w-4 h-4" />
          <span className="text-sm">Premium</span>
        </Button>
        <Button
          variant="ghost"
          className="w-full justify-start gap-2 text-sidebar-foreground hover:bg-sidebar-accent/10"
        >
          <LogOut className="w-4 h-4" />
          <span className="text-sm">Logout</span>
        </Button>
      </div>
    </div>
  )
}
