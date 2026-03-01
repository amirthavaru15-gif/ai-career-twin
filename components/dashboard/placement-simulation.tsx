'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Zap, Brain, Users } from 'lucide-react'

type SimulationRound = 'idle' | 'aptitude' | 'technical' | 'hr' | 'results'

const roundData = {
  aptitude: {
    name: 'Aptitude Round',
    icon: Brain,
    totalQuestions: 20,
    timeLimit: '20 mins',
    topics: ['Logical Reasoning', 'Quantitative Ability', 'Data Interpretation'],
    weaknesses: ['Time Management', 'Logical Patterns'],
    successRate: 72,
    feedback: 'Good attempt. Work on speed and logical patterns.',
  },
  technical: {
    name: 'Technical Round',
    icon: Zap,
    totalQuestions: 15,
    timeLimit: '45 mins',
    topics: ['Data Structures', 'Algorithms', 'System Design', 'SQL'],
    weaknesses: ['SQL Queries', 'Complex Algorithms'],
    successRate: 68,
    feedback: 'Decent performance. SQL needs improvement.',
  },
  hr: {
    name: 'HR Round',
    icon: Users,
    totalQuestions: 8,
    timeLimit: '30 mins',
    topics: ['Communication', 'Team Collaboration', 'Problem-Solving', 'Adaptability'],
    weaknesses: ['Confidence'],
    successRate: 82,
    feedback: 'Excellent communication skills. Great presentation!',
  },
}

export function PlacementSimulation() {
  const [currentRound, setCurrentRound] = useState<SimulationRound>('idle')
  const [results, setResults] = useState<{ aptitude: number; technical: number; hr: number } | null>(null)
  const [isSimulating, setIsSimulating] = useState(false)

  const startSimulation = () => {
    setCurrentRound('aptitude')
    setIsSimulating(true)
  }

  const moveToNextRound = (nextRound: SimulationRound) => {
    setCurrentRound(nextRound)
  }

  const runFullSimulation = async () => {
    setCurrentRound('aptitude')
    setIsSimulating(true)

    await new Promise(r => setTimeout(r, 1500))
    moveToNextRound('technical')

    await new Promise(r => setTimeout(r, 1500))
    moveToNextRound('hr')

    await new Promise(r => setTimeout(r, 1500))

    const simulatedResults = {
      aptitude: 72,
      technical: 68,
      hr: 82,
    }
    setResults(simulatedResults)
    setCurrentRound('results')
  }

  if (currentRound === 'idle') {
    return (
      <div className="p-8 space-y-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Zap className="w-8 h-8 text-accent" />
            <h1 className="text-3xl font-bold gradient-text">Placement Simulation Mode</h1>
          </div>
          <p className="text-foreground/60">Simulate a complete placement round experience</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(roundData).map(([key, round]) => {
            const Icon = round.icon
            return (
              <Card key={key} className="glass-effect border border-border/40 p-6 space-y-4 hover:border-accent/50 transition-all cursor-pointer">
                <div className="flex items-center gap-2">
                  <Icon className="w-6 h-6 text-accent" />
                  <h3 className="font-semibold text-foreground">{round.name}</h3>
                </div>
                <div className="space-y-2 text-sm">
                  <p className="text-foreground/70"><strong>{round.totalQuestions}</strong> questions</p>
                  <p className="text-foreground/70"><strong>{round.timeLimit}</strong> time limit</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {round.topics.slice(0, 2).map((topic, idx) => (
                    <Badge key={idx} className="bg-primary/20 border border-primary/40 text-primary text-xs">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </Card>
            )
          })}
        </div>

        <Card className="glass-effect border border-accent/30 p-8 text-center space-y-6 bg-gradient-to-r from-accent/5 to-primary/5">
          <h2 className="text-2xl font-bold text-foreground">Ready to Test Yourself?</h2>
          <p className="text-foreground/70 max-w-lg mx-auto">
            This simulation will test your skills across Aptitude, Technical, and HR rounds. Get real-time feedback and identify your weak areas.
          </p>
          <Button
            onClick={runFullSimulation}
            className="mx-auto gap-2 bg-gradient-to-r from-primary to-accent text-background hover:shadow-lg hover:shadow-accent/20"
          >
            <Zap className="w-5 h-5" />
            Start Full Simulation
          </Button>
        </Card>
      </div>
    )
  }

  if (currentRound === 'results' && results) {
    const finalScore = Math.round((results.aptitude + results.technical + results.hr) / 3)
    const passedRounds = Object.values(results).filter(s => s >= 70).length
    const offerProbability = (passedRounds / 3) * 100

    return (
      <div className="p-8 space-y-8">
        <div>
          <h1 className="text-3xl font-bold gradient-text mb-2">Simulation Results</h1>
          <p className="text-foreground/60">Your placement round performance analysis</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="glass-effect border border-border/40 p-4 text-center">
            <p className="text-3xl font-bold text-foreground">{finalScore}%</p>
            <p className="text-xs text-foreground/70 mt-1">Overall Score</p>
          </Card>
          <Card className="glass-effect border border-border/40 p-4 text-center">
            <p className="text-3xl font-bold text-foreground">{passedRounds}/3</p>
            <p className="text-xs text-foreground/70 mt-1">Rounds Passed</p>
          </Card>
          <Card className="glass-effect border border-border/40 p-4 text-center">
            <p className="text-3xl font-bold text-accent">{offerProbability.toFixed(0)}%</p>
            <p className="text-xs text-foreground/70 mt-1">Offer Probability</p>
          </Card>
          <Card className={`glass-effect border p-4 text-center ${finalScore >= 75 ? 'border-emerald-500/30 bg-gradient-to-r from-emerald-500/5 to-transparent' : 'border-red-500/30 bg-gradient-to-r from-red-500/5 to-transparent'}`}>
            <p className={`text-lg font-bold ${finalScore >= 75 ? 'text-emerald-400' : 'text-red-400'}`}>
              {finalScore >= 75 ? 'On Track' : 'Needs Work'}
            </p>
            <p className="text-xs text-foreground/70 mt-1">Status</p>
          </Card>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Round-by-Round Breakdown</h2>
          {Object.entries(results).map(([round, score]) => {
            const data = roundData[round as keyof typeof roundData]
            const Icon = data.icon
            return (
              <Card key={round} className="glass-effect border border-border/40 p-6 space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Icon className="w-6 h-6 text-accent" />
                    <h3 className="font-semibold text-foreground">{data.name}</h3>
                  </div>
                  <Badge className={`text-lg font-bold ${score >= 70 ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-400' : 'bg-red-500/20 border border-red-500/40 text-red-400'}`}>
                    {score}%
                  </Badge>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-foreground/70">Performance</span>
                    <span className="text-sm font-semibold text-foreground">{score}/100</span>
                  </div>
                  <Progress value={score} className="h-3" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">Weak Areas:</p>
                  <div className="flex flex-wrap gap-2">
                    {data.weaknesses.map((weakness, idx) => (
                      <Badge key={idx} className="bg-red-500/20 border border-red-500/40 text-red-400 text-xs">
                        {weakness}
                      </Badge>
                    ))}
                  </div>
                </div>

                <p className="text-sm text-foreground/70 italic">{data.feedback}</p>
              </Card>
            )
          })}
        </div>

        <Card className="glass-effect border border-accent/30 p-6 bg-gradient-to-r from-accent/5 to-primary/5 space-y-4">
          <h3 className="font-semibold text-foreground">Next Steps</h3>
          <ul className="space-y-2 text-sm text-foreground/70">
            <li>✓ Focus on SQL and Complex Algorithms for Technical Round</li>
            <li>✓ Practice reasoning problems under time pressure</li>
            <li>✓ Continue improving communication for HR</li>
            <li>✓ Complete targeted learning plan before next attempt</li>
          </ul>
        </Card>

        <div className="flex gap-4">
          <Button
            onClick={() => {
              setCurrentRound('idle')
              setResults(null)
            }}
            className="flex-1 bg-gradient-to-r from-primary to-accent text-background hover:shadow-lg hover:shadow-accent/20"
          >
            Back to Home
          </Button>
          <Button
            onClick={runFullSimulation}
            variant="outline"
            className="flex-1 border-border/40 hover:border-accent/50"
          >
            Retry Simulation After Upskill
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">Round: {currentRound.toUpperCase()}</h1>
        <p className="text-foreground/60">Simulation in progress...</p>
      </div>

      <Card className="glass-effect border border-border/40 p-8 text-center space-y-6">
        <div className="flex justify-center">
          <div className="w-16 h-16 rounded-full border-4 border-transparent border-t-primary border-r-accent animate-spin"></div>
        </div>
        <p className="text-lg text-foreground">Testing {currentRound === 'aptitude' ? 'Aptitude Skills' : currentRound === 'technical' ? 'Technical Skills' : 'HR Skills'}...</p>
      </Card>
    </div>
  )
}
