'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { FileText, AlertCircle, CheckCircle, TrendingUp } from 'lucide-react'
import { ResumeUpload } from './resume-upload'
import { ResumeImpact } from './resume-impact'

export function ResumeAnalysis() {
  const [showUploader, setShowUploader] = useState(false)
  const [showImpact, setShowImpact] = useState(false)

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-8 h-8 text-accent" />
            <h1 className="text-3xl font-bold gradient-text">Resume Analysis</h1>
          </div>
          <p className="text-foreground/60">AI-powered resume screening & authenticity check</p>
        </div>
        <Button
          onClick={() => setShowUploader(!showUploader)}
          className="bg-gradient-to-r from-primary to-accent text-background hover:shadow-lg hover:shadow-accent/20"
        >
          {showUploader ? 'Hide Uploader' : 'Upload New Resume'}
        </Button>
      </div>

      {/* Resume Upload Section */}
      {showUploader && <ResumeUpload />}

      {/* Impact View Toggle */}
      {!showUploader && !showImpact && (
        <div className="flex justify-center">
          <Button
            onClick={() => setShowImpact(true)}
            variant="outline"
            className="border-accent/30 hover:border-accent hover:bg-accent/5"
          >
            <TrendingUp className="w-4 h-4 mr-2" />
            View Resume Impact Analysis
          </Button>
        </div>
      )}

      {showImpact && (
        <Button
          onClick={() => setShowImpact(false)}
          variant="outline"
          className="mb-4 border-accent/30 hover:border-accent hover:bg-accent/5"
        >
          Back to Resume Analysis
        </Button>
      )}

      {showImpact ? (
        <ResumeImpact />
      ) : (
        <>
      {/* Overall Score */}
      <Card className="glass-effect p-8 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-sm text-foreground/60 mb-2">RESUME STRENGTH SCORE</h2>
            <p className="text-5xl font-bold">85/100</p>
            <p className="text-sm text-accent mt-2">Excellent - Top 20% quality</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-foreground/60 mb-2">ATS Score</p>
            <p className="text-4xl font-bold text-accent">92%</p>
            <Badge className="mt-2 bg-green-400/20 text-green-400">Pass</Badge>
          </div>
        </div>
        <Progress value={85} className="h-3" />
      </Card>

      {/* Analysis Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Positive Feedback */}
        <Card className="glass-effect p-6 border-l-4 border-green-400/50">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-400" />
            Strengths
          </h3>
          <div className="space-y-3">
            <FeedbackItem text="Excellent project quantification with measurable impact" positive />
            <FeedbackItem text="Strong technical skill highlighting" positive />
            <FeedbackItem text="Good use of action verbs throughout" positive />
            <FeedbackItem text="Proper formatting and ATS optimization" positive />
          </div>
        </Card>

        {/* Areas to Improve */}
        <Card className="glass-effect p-6 border-l-4 border-yellow-400/50">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-yellow-400" />
            Areas to Improve
          </h3>
          <div className="space-y-3">
            <FeedbackItem text="Add more quantifiable metrics to achievements" positive={false} />
            <FeedbackItem text="Include relevant certifications" positive={false} />
            <FeedbackItem text="Expand on system design involvement" positive={false} />
            <FeedbackItem text="Add contributions to open source or side projects" positive={false} />
          </div>
        </Card>
      </div>

      {/* Detailed Sections */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4">Section-by-Section Analysis</h2>
        <div className="space-y-4">
          <SectionCard
            title="Summary/Objective"
            score={88}
            feedback="Compelling and specific. Shows clear career goals."
          />
          <SectionCard
            title="Experience"
            score={85}
            feedback="Good impact statements but could use more metrics"
          />
          <SectionCard
            title="Skills"
            score={82}
            feedback="Well organized but missing some trending technologies"
          />
          <SectionCard
            title="Projects"
            score={90}
            feedback="Excellent descriptions with tangible outcomes"
          />
          <SectionCard
            title="Education"
            score={78}
            feedback="Include relevant coursework and achievements"
          />
        </div>
      </Card>

      {/* Authenticity Check */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4">AI Authenticity Check</h2>
        <div className="space-y-4">
          <AuthCheckItem 
            label="AI-Generated Content"
            status="PASS"
            detail="Resume appears genuinely written"
          />
          <AuthCheckItem
            label="Experience Verification"
            status="HIGH"
            detail="Skills align with described projects and experience"
          />
          <AuthCheckItem
            label="Buzzword Analysis"
            status="LOW"
            detail="Minimal corporate jargon detected - feels authentic"
          />
          <AuthCheckItem
            label="Consistency Check"
            status="PASS"
            detail="Timeline and skill progression make logical sense"
          />
        </div>
      </Card>

      {/* Improvement Suggestions */}
      <Card className="glass-effect p-6 bg-gradient-to-r from-accent/10 to-primary/10">
        <h2 className="font-semibold mb-4">Smart Improvement Suggestions</h2>
        <div className="space-y-4">
          <ImprovementSuggestion
            before="Led team on college project"
            after="Led 4-person team to build real-time notification system, improving user engagement by 35%"
            impact="Impact: +8 points"
          />
          <ImprovementSuggestion
            before="Worked with Python and SQL"
            after="Proficient in Python (2+ years), SQL, PostgreSQL. Built 3 full-stack applications"
            impact="Impact: +6 points"
          />
          <ImprovementSuggestion
            before="Participated in hackathon"
            after="Won 1st place in TechCrunch Disrupt hackathon 2023 out of 200+ teams"
            impact="Impact: +7 points"
          />
        </div>
      </Card>

      {/* Action Plan */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-accent" />
          Your Action Plan to Reach 95/100
        </h2>
        <div className="space-y-2">
          <ActionItem number={1} text="Add 3 more quantifiable metrics to projects" days="2 days" />
          <ActionItem number={2} text="Include AWS certification" days="1 day" />
          <ActionItem number={3} text="Add 2-3 GitHub project links" days="3 days" />
          <ActionItem number={4} text="Mention scale: 10K+ users/1M requests" days="1 day" />
        </div>
        <Button className="mt-6 w-full bg-gradient-to-r from-primary to-accent">
          Download Improved Resume Template
        </Button>
      </Card>
        </>
      )}
    </div>
  )
}

function FeedbackItem({ text, positive }: any) {
  return (
    <div className="flex gap-2">
      <span className={positive ? 'text-green-400' : 'text-yellow-400'}>•</span>
      <span className="text-sm">{text}</span>
    </div>
  )
}

function SectionCard({ title, score, feedback }: any) {
  return (
    <div className="p-4 rounded-lg bg-card/50 border border-border">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-medium">{title}</h3>
        <Badge className="bg-accent/30 text-accent">{score}%</Badge>
      </div>
      <p className="text-sm text-foreground/60">{feedback}</p>
      <Progress value={score} className="mt-3" />
    </div>
  )
}

function AuthCheckItem({ label, status, detail }: any) {
  const statusColor = {
    PASS: 'text-green-400',
    HIGH: 'text-yellow-400',
    LOW: 'text-green-400',
  }
  return (
    <div className="p-4 rounded-lg bg-card/50 border border-border">
      <div className="flex justify-between mb-2">
        <span className="font-medium">{label}</span>
        <Badge className={`${statusColor[status]} bg-${statusColor[status]}/20`}>{status}</Badge>
      </div>
      <p className="text-sm text-foreground/60">{detail}</p>
    </div>
  )
}

function ImprovementSuggestion({ before, after, impact }: any) {
  return (
    <div className="p-4 rounded-lg bg-card/50 border border-border">
      <p className="text-sm mb-2"><span className="text-foreground/60">Before:</span> {before}</p>
      <p className="text-sm mb-2"><span className="text-accent">After:</span> {after}</p>
      <p className="text-xs text-accent font-medium">{impact}</p>
    </div>
  )
}

function ActionItem({ number, text, days }: any) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-card/50">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/30 flex items-center justify-center">
        <span className="text-sm font-bold text-accent">{number}</span>
      </div>
      <div className="flex-1">
        <span className="text-sm">{text}</span>
      </div>
      <span className="text-xs text-foreground/60">{days}</span>
    </div>
  )
}
