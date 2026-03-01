'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { BookOpen, CheckCircle, Calendar, Target } from 'lucide-react'

export function LearningRoadmap() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="w-8 h-8 text-accent" />
          <h1 className="text-3xl font-bold gradient-text">Adaptive Learning Roadmap</h1>
        </div>
        <p className="text-foreground/60">Personalized 12-week path to job readiness</p>
      </div>

      {/* Timeline */}
      <Card className="glass-effect p-8 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-sm text-foreground/60 mb-2 uppercase">YOUR JOURNEY</h2>
            <p className="text-3xl font-bold">Week 5 of 12</p>
            <p className="text-sm text-accent mt-2">42% Complete - On Track! ✅</p>
          </div>
          <div className="text-right">
            <Calendar className="w-12 h-12 text-accent/30 mb-2" />
            <p className="text-sm text-foreground/60">Est. Completion</p>
            <p className="font-bold">Feb 28, 2025</p>
          </div>
        </div>
        <Progress value={42} className="h-3" />
      </Card>

      {/* Roadmap Phases */}
      <div className="space-y-4">
        <RoadmapPhase
          phase="Phase 1"
          title="Foundation Building"
          duration="Week 1-3"
          completed={true}
          progress={100}
          topics={['DSA Basics', 'Problem Patterns', 'Time Complexity']}
        />
        <RoadmapPhase
          phase="Phase 2"
          title="Intermediate Level"
          duration="Week 4-7"
          completed={false}
          progress={60}
          topics={['Advanced DSA', 'System Design Intro', 'Project Work']}
          current
        />
        <RoadmapPhase
          phase="Phase 3"
          title="Advanced & Interview Prep"
          duration="Week 8-10"
          completed={false}
          progress={0}
          topics={['System Design Deep Dive', 'Mock Interviews', 'Behavioral']}
        />
        <RoadmapPhase
          phase="Phase 4"
          title="Final Polish"
          duration="Week 11-12"
          completed={false}
          progress={0}
          topics={['Resume Finalization', 'Practice', 'Mental Prep']}
        />
      </div>

      {/* Weekly Tasks */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4">This Week's Tasks (Week 5)</h2>
        <div className="space-y-3">
          <WeeklyTask
            task="Complete 15 medium-level LeetCode DSA problems"
            status="completed"
            progress={100}
          />
          <WeeklyTask
            task="Study 2 system design patterns (Caching, Database Optimization)"
            status="in-progress"
            progress={50}
          />
          <WeeklyTask
            task="Build 1 mini project incorporating learned concepts"
            status="not-started"
            progress={0}
          />
          <WeeklyTask
            task="Record and review mock interview video"
            status="not-started"
            progress={0}
          />
        </div>
      </Card>

      {/* Daily Schedule */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4">Suggested Daily Schedule</h2>
        <div className="space-y-2">
          <DailySchedule time="9:00 - 10:30" activity="DSA Practice" duration="90 min" />
          <DailySchedule time="10:30 - 10:45" activity="Break" duration="15 min" />
          <DailySchedule time="10:45 - 12:00" activity="System Design Study" duration="75 min" />
          <DailySchedule time="12:00 - 1:00" activity="Lunch Break" duration="60 min" />
          <DailySchedule time="1:00 - 2:30" activity="Project/Coding" duration="90 min" />
          <DailySchedule time="2:30 - 3:00" activity="Review & Reflection" duration="30 min" />
        </div>
      </Card>

      {/* Resource Library */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4">Recommended Resources</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ResourceCard
            category="Data Structures"
            resources={['LeetCode (1000+ problems)', 'GeeksforGeeks (tutorials)', 'YouTube (detailed explanations)']}
          />
          <ResourceCard
            category="System Design"
            resources={['ByteByteGo (clear explanations)', 'Grokking SD (hands-on)', 'Alex Xu (comprehensive)']}
          />
          <ResourceCard
            category="Web Development"
            resources={['Next.js docs', 'Full Stack Open', 'Web Dev masterclass']}
          />
          <ResourceCard
            category="Mock Interviews"
            resources={['CareerOS AI', 'Pramp (peer interview)', 'InterviewBit (problems)']}
          />
        </div>
      </Card>

      {/* Milestones */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-accent" />
          Key Milestones
        </h2>
        <div className="space-y-3">
          <MilestoneItem
            week="Week 3"
            milestone="Complete 100 DSA problems"
            status="completed"
          />
          <MilestoneItem
            week="Week 5"
            milestone="First mock interview with good performance"
            status="current"
          />
          <MilestoneItem
            week="Week 8"
            milestone="Master 5 system design patterns"
            status="upcoming"
          />
          <MilestoneItem
            week="Week 10"
            milestone="Complete 2 full projects with metrics"
            status="upcoming"
          />
          <MilestoneItem
            week="Week 12"
            milestone="Ready for placement - 85+ score"
            status="upcoming"
          />
        </div>
      </Card>

      {/* Progress Insights */}
      <Card className="glass-effect p-6 border-l-4 border-accent">
        <h2 className="font-semibold mb-4">📊 Your Progress Insights</h2>
        <ul className="space-y-2 text-sm">
          <li className="flex gap-2">
            <span className="text-accent">✓</span>
            <span>On track to complete roadmap by Feb 28, 2025</span>
          </li>
          <li className="flex gap-2">
            <span className="text-accent">✓</span>
            <span>DSA progress is strong - 72% → current pace will reach 85% by week 8</span>
          </li>
          <li className="flex gap-2">
            <span className="text-accent">✓</span>
            <span>System Design lag identified - extra sessions added for next 2 weeks</span>
          </li>
          <li className="flex gap-2">
            <span className="text-accent">✓</span>
            <span>Recommendation: Increase mock interviews to 2/week for better results</span>
          </li>
        </ul>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Button size="lg" className="bg-gradient-to-r from-primary to-accent">
          Start Today's Session
        </Button>
        <Button size="lg" variant="outline">
          View All Resources
        </Button>
        <Button size="lg" variant="outline">
          Adjust Schedule
        </Button>
      </div>
    </div>
  )
}

interface RoadmapPhaseProps {
  phase: string
  title: string
  duration: string
  completed: boolean
  progress: number
  topics: string[]
  current?: boolean
}

function RoadmapPhase({ phase, title, duration, completed, progress, topics, current }: RoadmapPhaseProps) {
  return (
    <Card className={`glass-effect p-6 border-l-4 ${
      completed ? 'border-green-400/50' : current ? 'border-accent/50' : 'border-foreground/20'
    }`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <p className="text-sm font-semibold text-accent">{phase}</p>
            {completed ? (
              <CheckCircle className="w-4 h-4 text-green-400" />
            ) : current ? (
              <Badge className="bg-accent/30 text-accent text-xs">Current</Badge>
            ) : null}
          </div>
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="text-sm text-foreground/60">{duration}</p>
        </div>
        <p className="text-2xl font-bold">{progress}%</p>
      </div>
      <Progress value={progress} className="mb-4" />
      <div className="flex flex-wrap gap-2">
        {topics.map((topic, idx) => (
          <Badge key={idx} variant="secondary" className="text-xs">
            {topic}
          </Badge>
        ))}
      </div>
    </Card>
  )
}

function WeeklyTask({ task, status, progress }: any) {
  const statusColors = {
    completed: 'text-green-400',
    'in-progress': 'text-yellow-400',
    'not-started': 'text-foreground/60',
  }

  return (
    <div className="p-4 rounded-lg bg-card/50 border border-border">
      <div className="flex items-start justify-between mb-2">
        <p className="font-medium">{task}</p>
        <Badge className={`${statusColors[status as keyof typeof statusColors]}`}>
          {status.replace('-', ' ')}
        </Badge>
      </div>
      <Progress value={progress} className="h-2" />
    </div>
  )
}

function DailySchedule({ time, activity, duration }: any) {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-card/50 border border-border">
      <div>
        <p className="font-medium text-sm">{activity}</p>
        <p className="text-xs text-foreground/60">{time}</p>
      </div>
      <Badge variant="secondary">{duration}</Badge>
    </div>
  )
}

function ResourceCard({ category, resources }: any) {
  return (
    <Card className="p-4 bg-card/50">
      <h3 className="font-medium mb-3">{category}</h3>
      <ul className="space-y-2">
        {resources.map((resource: string, idx: number) => (
          <li key={idx} className="text-sm text-foreground/60 flex gap-2">
            <span className="text-accent">→</span>
            <span>{resource}</span>
          </li>
        ))}
      </ul>
    </Card>
  )
}

function MilestoneItem({ week, milestone, status }: any) {
  const statusIcon = {
    completed: '✓',
    current: '→',
    upcoming: '○',
  }

  return (
    <div className="flex gap-4 items-start p-4 rounded-lg bg-card/50 border border-border">
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold ${
        status === 'completed' ? 'bg-green-400/30 text-green-400' :
        status === 'current' ? 'bg-accent/30 text-accent' :
        'bg-foreground/20 text-foreground/60'
      }`}>
        {statusIcon[status as keyof typeof statusIcon]}
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium">{milestone}</p>
        <p className="text-xs text-foreground/60">{week}</p>
      </div>
    </div>
  )
}
