'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Award, Download, Share2, QrCode } from 'lucide-react'

const skills = [
  { name: 'React', level: 'Advanced', verified: true, badge: 'Expert' },
  { name: 'TypeScript', level: 'Advanced', verified: true, badge: 'Expert' },
  { name: 'Node.js', level: 'Intermediate', verified: true, badge: 'Professional' },
  { name: 'SQL', level: 'Intermediate', verified: true, badge: 'Professional' },
  { name: 'UI/UX Design', level: 'Intermediate', verified: true, badge: 'Professional' },
]

const projects = [
  { name: 'E-Commerce Platform', impact: 'High', status: 'Completed' },
  { name: 'AI Career Twin System', impact: 'High', status: 'Completed' },
  { name: 'Data Visualization Dashboard', impact: 'Medium', status: 'In Progress' },
]

const badges = [
  { name: 'Quick Learner', icon: '⚡', earned: true },
  { name: 'Problem Solver', icon: '🧩', earned: true },
  { name: 'Team Player', icon: '👥', earned: true },
  { name: 'Innovation Pioneer', icon: '🚀', earned: true },
]

export function SkillPassport() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Award className="w-8 h-8 text-accent" />
            <h1 className="text-3xl font-bold gradient-text">Digital Skill Passport</h1>
          </div>
          <p className="text-foreground/60">Your verified career credentials and achievements</p>
        </div>
        <div className="flex gap-2">
          <Button className="gap-2 bg-primary/20 border border-primary/40 hover:border-primary/80 text-primary">
            <Download className="w-4 h-4" />
            Download
          </Button>
          <Button className="gap-2 bg-accent/20 border border-accent/40 hover:border-accent/80 text-accent">
            <Share2 className="w-4 h-4" />
            Share
          </Button>
        </div>
      </div>

      {/* Passport Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Card */}
        <Card className="glass-effect border border-border/40 md:col-span-1 p-6 space-y-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl font-bold text-background">
            JD
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">John Doe</h2>
            <p className="text-sm text-foreground/60">Full Stack Developer</p>
            <Badge className="mt-2 bg-accent/20 border border-accent/40 text-accent">Verified</Badge>
          </div>
          <div className="space-y-2 text-sm">
            <p className="text-foreground/70"><strong>Readiness:</strong> <span className="text-accent">92%</span></p>
            <p className="text-foreground/70"><strong>Placement Ready:</strong> Yes</p>
            <p className="text-foreground/70"><strong>Last Updated:</strong> Today</p>
          </div>
        </Card>

        {/* Stats Cards */}
        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Skills', value: '24', color: 'from-primary to-primary/50' },
            { label: 'Projects', value: '8', color: 'from-accent to-accent/50' },
            { label: 'Certifications', value: '5', color: 'from-emerald-500 to-emerald-500/50' },
          ].map((stat, idx) => (
            <Card key={idx} className="glass-effect border border-border/40 p-4 text-center">
              <p className="text-3xl font-bold gradient-text">{stat.value}</p>
              <p className="text-sm text-foreground/70 mt-1">{stat.label}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Skills Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <span className="text-accent">★</span> Verified Skills
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skills.map((skill, idx) => (
            <Card key={idx} className="glass-effect border border-border/40 p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-foreground">{skill.name}</h3>
                <Badge className="bg-accent/20 border border-accent/40 text-accent text-xs">
                  {skill.badge}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-foreground/70">{skill.level}</span>
                {skill.verified && <span className="text-accent">✓ Verified</span>}
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Projects Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <span className="text-primary">★</span> Showcase Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project, idx) => (
            <Card key={idx} className="glass-effect border border-border/40 p-4">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold text-foreground">{project.name}</h3>
                <Badge className={`text-xs ${
                  project.impact === 'High'
                    ? 'bg-red-500/20 border border-red-500/40 text-red-400'
                    : 'bg-yellow-500/20 border border-yellow-500/40 text-yellow-400'
                }`}>
                  {project.impact} Impact
                </Badge>
              </div>
              <p className="text-sm text-foreground/70">{project.status}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Achievement Badges</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {badges.map((badge, idx) => (
            <Card
              key={idx}
              className="glass-effect border border-border/40 p-4 text-center cursor-pointer hover:border-accent/50 transition-all"
            >
              <div className="text-3xl mb-2">{badge.icon}</div>
              <p className="text-sm font-semibold text-foreground">{badge.name}</p>
              {badge.earned && <p className="text-xs text-accent mt-2">Earned ✓</p>}
            </Card>
          ))}
        </div>
      </div>

      {/* QR Code Section */}
      <Card className="glass-effect border border-border/40 p-6 text-center space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Share Your Passport</h3>
        <div className="w-32 h-32 bg-foreground/5 border border-border rounded-lg mx-auto flex items-center justify-center">
          <QrCode className="w-16 h-16 text-foreground/30" />
        </div>
        <p className="text-sm text-foreground/70">Recruiters can scan this to view your profile</p>
        <Button className="w-full bg-gradient-to-r from-primary to-accent text-background hover:shadow-lg hover:shadow-accent/20">
          Generate Shareable Link
        </Button>
      </Card>
    </div>
  )
}
