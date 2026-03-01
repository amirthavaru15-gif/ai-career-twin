'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { TrendingUp, BookOpen, AlertCircle } from 'lucide-react'

interface Skill {
  name: string
  current: number
  required: number
  courses: string[]
  resources: string
}

const skillGaps: Skill[] = [
  {
    name: 'Data Structures & Algorithms',
    current: 72,
    required: 90,
    courses: ['LeetCode DSA Course', 'GeeksforGeeks DSA', 'Striver CP Sheet'],
    resources: '45 days | 2 hours daily',
  },
  {
    name: 'System Design',
    current: 65,
    required: 85,
    courses: ['Grokking System Design', 'ByteByteGo', 'System Design Interview'],
    resources: '30 days | 1.5 hours daily',
  },
  {
    name: 'Cloud Technologies (AWS)',
    current: 55,
    required: 80,
    courses: ['AWS Certified Solutions Architect', 'A Cloud Guru', 'Linux Academy'],
    resources: '60 days | 2 hours daily',
  },
  {
    name: 'Full Stack Development',
    current: 80,
    required: 85,
    courses: ['Advanced React', 'Node.js Advanced', 'Next.js'],
    resources: '20 days | 1 hour daily',
  },
  {
    name: 'Communication & Soft Skills',
    current: 75,
    required: 80,
    courses: ['TED talks', 'Presentation skills workshop', 'Mock conversations'],
    resources: '15 days | 30 min daily',
  },
]

export function SkillGap() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <TrendingUp className="w-8 h-8 text-accent" />
          <h1 className="text-3xl font-bold gradient-text">Skill Gap Heatmap</h1>
        </div>
        <p className="text-foreground/60">Compare your skills with industry requirements & top performers</p>
      </div>

      {/* Summary */}
      <Card className="glass-effect p-6 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <SummaryItem label="Overall Score" value="72%" trend="+5% this month" />
          <SummaryItem label="Time to Ready" value="8 weeks" trend="Current pace" />
          <SummaryItem label="Critical Gaps" value="2 skills" trend="DSA, System Design" />
        </div>
      </Card>

      {/* Skill Cards */}
      <div className="space-y-4">
        {skillGaps.map((skill, idx) => (
          <SkillGapCard key={idx} skill={skill} />
        ))}
      </div>

      {/* Learning Path */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-accent" />
          Personalized Learning Path
        </h2>
        <div className="space-y-4">
          <div className="flex items-start gap-4 p-4 rounded-lg bg-card/50">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/30 flex items-center justify-center">
              <span className="text-sm font-bold text-accent">1</span>
            </div>
            <div className="flex-1">
              <h3 className="font-medium mb-2">Week 1-3: DSA Foundation</h3>
              <p className="text-sm text-foreground/60">Master arrays, linked lists, and basic problem patterns</p>
              <div className="mt-3 flex gap-2">
                <Badge variant="secondary">LeetCode</Badge>
                <Badge variant="secondary">GeeksforGeeks</Badge>
              </div>
            </div>
            <Button size="sm" variant="outline">Start</Button>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-lg bg-card/50">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/30 flex items-center justify-center">
              <span className="text-sm font-bold text-accent">2</span>
            </div>
            <div className="flex-1">
              <h3 className="font-medium mb-2">Week 4-6: System Design Basics</h3>
              <p className="text-sm text-foreground/60">Database design, API design, and scalability concepts</p>
              <div className="mt-3 flex gap-2">
                <Badge variant="secondary">ByteByteGo</Badge>
                <Badge variant="secondary">YouTube</Badge>
              </div>
            </div>
            <Button size="sm" variant="outline">Start</Button>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-lg bg-card/50">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/30 flex items-center justify-center">
              <span className="text-sm font-bold text-accent">3</span>
            </div>
            <div className="flex-1">
              <h3 className="font-medium mb-2">Week 7-8: Mock Interviews & Polish</h3>
              <p className="text-sm text-foreground/60">Practice with AI and peers, refine communication</p>
              <div className="mt-3 flex gap-2">
                <Badge variant="secondary">CareerOS AI</Badge>
                <Badge variant="secondary">Peer Groups</Badge>
              </div>
            </div>
            <Button size="sm" variant="outline">Start</Button>
          </div>
        </div>
      </Card>

      {/* Recommendations */}
      <Card className="glass-effect p-6 border-l-4 border-accent">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-accent" />
          Smart Recommendations
        </h2>
        <ul className="space-y-2 text-sm">
          <li className="flex gap-2">
            <span className="text-accent">→</span>
            <span>Focus on DSA first - 89% of top companies test this heavily</span>
          </li>
          <li className="flex gap-2">
            <span className="text-accent">→</span>
            <span>Your web dev is strong - leverage this in projects</span>
          </li>
          <li className="flex gap-2">
            <span className="text-accent">→</span>
            <span>Cloud skills are trending - AWS certification can boost offers by 20%</span>
          </li>
          <li className="flex gap-2">
            <span className="text-accent">→</span>
            <span>Join peer study groups to improve communication skills</span>
          </li>
        </ul>
      </Card>
    </div>
  )
}

function SummaryItem({ label, value, trend }: any) {
  return (
    <div>
      <p className="text-sm text-foreground/60 mb-1">{label}</p>
      <p className="text-2xl font-bold mb-1">{value}</p>
      <p className="text-xs text-accent">{trend}</p>
    </div>
  )
}

function SkillGapCard({ skill }: { skill: Skill }) {
  const gapPercentage = skill.required - skill.current
  const gapSeverity = gapPercentage > 20 ? 'high' : gapPercentage > 10 ? 'medium' : 'low'

  return (
    <Card className="glass-effect p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold mb-2">{skill.name}</h3>
          <div className="flex gap-6 text-sm">
            <div>
              <span className="text-foreground/60">Your Level: </span>
              <span className="font-medium text-accent">{skill.current}%</span>
            </div>
            <div>
              <span className="text-foreground/60">Required: </span>
              <span className="font-medium">{skill.required}%</span>
            </div>
            <div>
              <span className="text-foreground/60">Gap: </span>
              <span className={`font-medium ${gapSeverity === 'high' ? 'text-red-400' : gapSeverity === 'medium' ? 'text-yellow-400' : 'text-green-400'}`}>
                {gapPercentage}%
              </span>
            </div>
          </div>
        </div>
        <Badge className={
          gapSeverity === 'high'
            ? 'bg-red-400/20 text-red-400'
            : gapSeverity === 'medium'
            ? 'bg-yellow-400/20 text-yellow-400'
            : 'bg-green-400/20 text-green-400'
        }>
          {gapSeverity}
        </Badge>
      </div>

      <Progress value={skill.current} className="mb-4" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-foreground/60 mb-2">Recommended Courses:</p>
          <ul className="space-y-1">
            {skill.courses.map((course, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <span className="text-accent">•</span>
                <span>{course}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-foreground/60 mb-2">Time Required:</p>
          <p className="font-medium text-accent">{skill.resources}</p>
        </div>
      </div>
    </Card>
  )
}
