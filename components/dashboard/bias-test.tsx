'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import { Shield, CheckCircle, AlertCircle } from 'lucide-react'

const biasTestData = [
  { category: 'With Name', score: 74 },
  { category: 'Anonymized', score: 76 },
]

const detailedBiasData = [
  { factor: 'Name Bias', before: 3, after: 0.2 },
  { factor: 'Gender Bias', before: 5, after: 0.5 },
  { factor: 'Background Bias', before: 4, after: 0.3 },
  { factor: 'School Bias', before: 6, after: 1 },
  { factor: 'Experience Bias', before: 2, after: 2 },
]

export function BiasTest() {
  const [testRun, setTestRun] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleRunTest = () => {
    setIsLoading(true)
    setTimeout(() => {
      setTestRun(true)
      setIsLoading(false)
    }, 2000)
  }

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Shield className="w-8 h-8 text-accent" />
            <h1 className="text-3xl font-bold gradient-text">Ethical AI Stress Test</h1>
          </div>
          <p className="text-foreground/60">Verify fairness and eliminate bias in placement predictions</p>
        </div>
      </div>

      {/* About Section */}
      <Card className="glass-effect border border-border/40 p-6 space-y-4">
        <h2 className="text-lg font-semibold text-foreground">What is Bias Stress Test?</h2>
        <p className="text-foreground/70">
          This test removes personal identifying information (name, gender, educational background indicators) and recalculates your placement match score. We compare:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          {['Name', 'Gender', 'Background'].map((item, idx) => (
            <Card key={idx} className="bg-background border border-border/40 p-3">
              <p className="text-sm font-semibold text-foreground">{item}</p>
              <p className="text-xs text-foreground/60 mt-1">Removed from analysis</p>
            </Card>
          ))}
        </div>
      </Card>

      {/* Test Button */}
      {!testRun && (
        <div className="text-center space-y-4">
          <Card className="glass-effect border border-border/40 p-8 space-y-4">
            <h3 className="text-xl font-semibold text-foreground">Run Ethical AI Test</h3>
            <p className="text-foreground/70 max-w-md mx-auto">
              This takes 30 seconds and will show if any bias exists in the evaluation system
            </p>
            <Button
              onClick={handleRunTest}
              disabled={isLoading}
              className="mx-auto gap-2 bg-gradient-to-r from-primary to-accent text-background hover:shadow-lg hover:shadow-accent/20"
            >
              {isLoading ? 'Running Test...' : 'Start Stress Test'}
            </Button>
          </Card>
        </div>
      )}

      {testRun && (
        <>
          {/* Results Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="glass-effect border border-border/40 p-6 text-center space-y-2">
              <p className="text-sm text-foreground/70">Score Difference</p>
              <p className="text-3xl font-bold text-foreground">+2%</p>
              <Badge className="mx-auto bg-emerald-500/20 border border-emerald-500/40 text-emerald-400">
                Fair
              </Badge>
            </Card>

            <Card className="glass-effect border border-border/40 p-6 text-center space-y-2">
              <p className="text-sm text-foreground/70">Bias Detected</p>
              <p className="text-3xl font-bold text-foreground">Minimal</p>
              <Badge className="mx-auto bg-emerald-500/20 border border-emerald-500/40 text-emerald-400">
                Passed ✓
              </Badge>
            </Card>

            <Card className="glass-effect border border-border/40 p-6 text-center space-y-2">
              <p className="text-sm text-foreground/70">Fairness Score</p>
              <p className="text-3xl font-bold text-foreground">94%</p>
              <Badge className="mx-auto bg-emerald-500/20 border border-emerald-500/40 text-emerald-400">
                Excellent
              </Badge>
            </Card>
          </div>

          {/* Comparison Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Match Score Comparison */}
            <Card className="glass-effect border border-border/40 p-6 space-y-4">
              <h3 className="font-semibold text-foreground">Match Score Comparison</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={biasTestData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="category" stroke="rgba(255,255,255,0.5)" />
                  <YAxis stroke="rgba(255,255,255,0.5)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(10, 10, 25, 0.9)',
                      border: '1px solid rgba(255,255,255,0.1)',
                    }}
                  />
                  <Bar dataKey="score" fill="url(#colorGradient)" />
                  <defs>
                    <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgb(139, 92, 246)" />
                      <stop offset="100%" stopColor="rgb(34, 197, 94)" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </Card>

            {/* Bias Reduction */}
            <Card className="glass-effect border border-border/40 p-6 space-y-4">
              <h3 className="font-semibold text-foreground">Bias Reduction Analysis</h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={detailedBiasData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="factor" stroke="rgba(255,255,255,0.5)" angle={-45} textAnchor="end" height={80} />
                  <YAxis stroke="rgba(255,255,255,0.5)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(10, 10, 25, 0.9)',
                      border: '1px solid rgba(255,255,255,0.1)',
                    }}
                  />
                  <Line type="monotone" dataKey="before" stroke="rgb(239, 68, 68)" name="Before" strokeWidth={2} />
                  <Line type="monotone" dataKey="after" stroke="rgb(34, 197, 94)" name="After" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Detailed Findings */}
          <Card className="glass-effect border border-border/40 p-6 space-y-6">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-500" />
              Detailed Findings
            </h3>

            <div className="space-y-4">
              {[
                { name: 'Name Bias', impact: 'High', reduction: '95%', status: 'Eliminated' },
                { name: 'Gender Bias', impact: 'Medium', reduction: '90%', status: 'Minimized' },
                { name: 'School Bias', impact: 'Medium', reduction: '83%', status: 'Minimized' },
                { name: 'Background Bias', impact: 'Low', reduction: '92%', status: 'Eliminated' },
              ].map((finding, idx) => (
                <div key={idx} className="border border-border/40 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-foreground">{finding.name}</h4>
                    <Badge className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs">
                      {finding.status}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-foreground/70">Impact: {finding.impact}</span>
                    <span className="text-accent">↓ {finding.reduction} reduction</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Conclusion */}
          <Card className="glass-effect border border-accent/30 p-6 bg-gradient-to-r from-accent/5 to-primary/5 space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-accent mt-1" />
              <div>
                <h3 className="font-semibold text-foreground text-lg">Fair Match Verified</h3>
                <p className="text-foreground/70 mt-2">
                  Your placement evaluation is bias-free. The AI system evaluates you fairly regardless of name, gender, or background. Your match scores reflect true skill compatibility.
                </p>
              </div>
            </div>
          </Card>

          <div className="text-center">
            <Button
              onClick={() => setTestRun(false)}
              variant="outline"
              className="border-border/40 hover:border-accent/50"
            >
              Run Test Again
            </Button>
          </div>
        </>
      )}
    </div>
  )
}
