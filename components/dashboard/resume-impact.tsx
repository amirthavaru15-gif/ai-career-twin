'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { TrendingUp, Award, Zap, Target } from 'lucide-react'

export function ResumeImpact() {
  const improvements = [
    {
      title: 'Add Quantified Metrics',
      currentImpact: 72,
      potentialImpact: 88,
      gain: 16,
      skills: ['Communication', 'Leadership', 'Analytics']
    },
    {
      title: 'Include Certifications',
      currentImpact: 72,
      potentialImpact: 81,
      gain: 9,
      skills: ['AWS', 'Azure', 'GCP']
    },
    {
      title: 'Add Project Scale Details',
      currentImpact: 72,
      potentialImpact: 85,
      gain: 13,
      skills: ['System Design', 'Scalability']
    },
    {
      title: 'Highlight Open Source',
      currentImpact: 72,
      potentialImpact: 79,
      gain: 7,
      skills: ['Community', 'Collaboration']
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Zap className="w-6 h-6 text-accent" />
          <h2 className="text-2xl font-bold">Resume Impact Analysis</h2>
        </div>
        <p className="text-foreground/60">See exactly how resume improvements boost your placement chances</p>
      </div>

      {/* Current vs Potential */}
      <Card className="glass-effect p-6 bg-gradient-to-r from-accent/10 to-primary/10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-foreground/60 mb-2">Current Placement Probability</p>
            <p className="text-4xl font-bold text-accent">72%</p>
            <Badge className="mt-2 bg-yellow-400/20 text-yellow-400">Can Improve</Badge>
          </div>
          <div className="flex items-center justify-center">
            <TrendingUp className="w-8 h-8 text-primary" />
          </div>
          <div>
            <p className="text-sm text-foreground/60 mb-2">Potential with All Improvements</p>
            <p className="text-4xl font-bold text-green-400">89%</p>
            <Badge className="mt-2 bg-green-400/20 text-green-400">Achievable</Badge>
          </div>
        </div>
      </Card>

      {/* Improvement Opportunities */}
      <div className="space-y-4">
        <h3 className="font-semibold">Quick Wins Ranked by Impact</h3>
        {improvements.map((improvement, index) => (
          <Card key={index} className="glass-effect p-5 hover:border-accent/50 transition-all">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-sm font-bold text-accent">
                    {index + 1}
                  </div>
                  <h4 className="font-semibold">{improvement.title}</h4>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {improvement.skills.map((skill) => (
                    <Badge key={skill} variant="outline" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-green-400">+{improvement.gain}%</p>
                <p className="text-xs text-foreground/60">Impact</p>
              </div>
            </div>

            {/* Impact Visualization */}
            <div className="space-y-3">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-foreground/60">Current</span>
                  <span className="text-xs font-semibold text-accent">{improvement.currentImpact}%</span>
                </div>
                <Progress value={improvement.currentImpact} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-foreground/60">After Improvement</span>
                  <span className="text-xs font-semibold text-green-400">{improvement.potentialImpact}%</span>
                </div>
                <Progress value={improvement.potentialImpact} className="h-2 bg-green-400/20" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Implementation Timeline */}
      <Card className="glass-effect p-6">
        <div className="flex items-center gap-2 mb-4">
          <Target className="w-5 h-5 text-accent" />
          <h3 className="font-semibold">Recommended Timeline</h3>
        </div>
        <div className="space-y-4">
          <TimelineItem week="Week 1" task="Add metrics to 3 projects" confidence="High" />
          <TimelineItem week="Week 2" task="Research & add 2 certifications" confidence="Medium" />
          <TimelineItem week="3-4" task="Document system design projects" confidence="High" />
          <TimelineItem week="Week 5" task="Find & highlight open source work" confidence="Low" />
        </div>
        <div className="mt-4 p-3 rounded-lg bg-green-400/10 border border-green-400/30">
          <p className="text-sm text-green-400">
            <span className="font-semibold">Estimated Result:</span> Complete all improvements in 5 weeks for ~17% placement probability increase
          </p>
        </div>
      </Card>

      {/* Skill Alignment */}
      <Card className="glass-effect p-6">
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-5 h-5 text-accent" />
          <h3 className="font-semibold">Skills Needed for Top Roles</h3>
        </div>
        <div className="space-y-3">
          <SkillComparisonItem 
            skill="System Design"
            hasInResume={false}
            topCompanies={['Google', 'Microsoft', 'Amazon']}
          />
          <SkillComparisonItem 
            skill="AWS/Cloud"
            hasInResume={false}
            topCompanies={['AWS', 'Azure Partners', 'Google Cloud']}
          />
          <SkillComparisonItem 
            skill="Leadership"
            hasInResume={true}
            topCompanies={['Meta', 'Apple', 'Netflix']}
          />
          <SkillComparisonItem 
            skill="Problem Solving"
            hasInResume={true}
            topCompanies={['All Top Companies']}
          />
        </div>
      </Card>

      {/* ROI Calculator */}
      <Card className="glass-effect p-6 bg-gradient-to-r from-primary/5 to-accent/5">
        <h3 className="font-semibold mb-4">Resume Improvement ROI</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ROIItem 
            improvement="Better Metrics"
            timeInvestment="2-3 hours"
            placementBoost="7-10%"
            salaryImpact="₹2-3 LPA"
          />
          <ROIItem 
            improvement="Certifications"
            timeInvestment="40-50 hours"
            placementBoost="8-12%"
            salaryImpact="₹3-5 LPA"
          />
          <ROIItem 
            improvement="Project Details"
            timeInvestment="3-4 hours"
            placementBoost="5-8%"
            salaryImpact="₹1.5-2.5 LPA"
          />
          <ROIItem 
            improvement="Open Source"
            timeInvestment="10-15 hours"
            placementBoost="4-7%"
            salaryImpact="₹1-2 LPA"
          />
        </div>
      </Card>
    </div>
  )
}

function TimelineItem({ week, task, confidence }: any) {
  const confidenceColor = {
    High: 'bg-green-400/20 text-green-400',
    Medium: 'bg-yellow-400/20 text-yellow-400',
    Low: 'bg-orange-400/20 text-orange-400'
  }
  
  return (
    <div className="flex items-start gap-4 p-3 rounded-lg bg-card/50">
      <div className="w-16 h-12 rounded-lg bg-accent/20 flex items-center justify-center text-sm font-semibold text-accent">
        {week}
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium">{task}</p>
      </div>
      <Badge className={confidenceColor[confidence as keyof typeof confidenceColor]}>
        {confidence}
      </Badge>
    </div>
  )
}

function SkillComparisonItem({ skill, hasInResume, topCompanies }: any) {
  return (
    <div className="p-3 rounded-lg bg-card/50 border border-border">
      <div className="flex items-center justify-between mb-2">
        <span className="font-medium">{skill}</span>
        <div className="flex gap-2">
          <Badge className={hasInResume ? 'bg-green-400/20 text-green-400' : 'bg-yellow-400/20 text-yellow-400'}>
            {hasInResume ? 'In Resume' : 'Missing'}
          </Badge>
        </div>
      </div>
      <p className="text-xs text-foreground/60">Top companies: {topCompanies.join(', ')}</p>
    </div>
  )
}

function ROIItem({ improvement, timeInvestment, placementBoost, salaryImpact }: any) {
  return (
    <div className="p-4 rounded-lg bg-card/50 border border-border">
      <p className="font-medium mb-3">{improvement}</p>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-foreground/60">Time Investment:</span>
          <span className="font-medium">{timeInvestment}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-foreground/60">Placement Boost:</span>
          <span className="font-medium text-accent">{placementBoost}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-foreground/60">Salary Impact:</span>
          <span className="font-medium text-green-400">{salaryImpact}</span>
        </div>
      </div>
    </div>
  )
}
