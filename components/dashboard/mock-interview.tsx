'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Video, Mic, Eye, MessageSquare } from 'lucide-react'

export function MockInterview() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Video className="w-8 h-8 text-accent" />
          <h1 className="text-3xl font-bold gradient-text">AI Mock Interviewer</h1>
        </div>
        <p className="text-foreground/60">Practice with emotion detection & real-time feedback</p>
      </div>

      {/* Start Interview */}
      <Card className="glass-effect p-8 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold mb-2">Ready to Practice?</h2>
            <p className="text-foreground/60 mb-4">Select interview type and difficulty level</p>
          </div>
          <div className="text-4xl opacity-10">🎥</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <InterviewOption
            type="HR Round"
            questions="5-10"
            duration="15-20 mins"
            description="Behavioral and soft skills"
          />
          <InterviewOption
            type="Technical Round"
            questions="3-5"
            duration="45-60 mins"
            description="DSA, System Design"
          />
          <InterviewOption
            type="Full Round"
            questions="8-15"
            duration="90-120 mins"
            description="HR + Technical combined"
          />
        </div>
      </Card>

      {/* Recent Sessions */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4">Recent Interview Sessions</h2>
        <div className="space-y-3">
          <InterviewSession
            date="Dec 15, 2024"
            type="Technical"
            score={78}
            feedback="Good problem solving, improve communication"
          />
          <InterviewSession
            date="Dec 12, 2024"
            type="HR"
            score={82}
            feedback="Excellent confidence and clear answers"
          />
          <InterviewSession
            date="Dec 10, 2024"
            type="Technical"
            score={72}
            feedback="DSA weak, practiced since. Retry soon"
          />
        </div>
      </Card>

      {/* Performance Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="glass-effect p-6">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Mic className="w-5 h-5 text-accent" />
            Speech Analytics
          </h2>
          <div className="space-y-4">
            <AnalyticsItem label="Clarity Score" value="82%" trend="+5%" />
            <AnalyticsItem label="Filler Words" value="2.3/min" trend="-0.5" negative />
            <AnalyticsItem label="Speaking Speed" value="145 WPM" trend="Perfect" />
            <AnalyticsItem label="Confidence Level" value="78%" trend="+3%" />
          </div>
        </Card>

        <Card className="glass-effect p-6">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Eye className="w-5 h-5 text-accent" />
            Eye Contact & Body Language
          </h2>
          <div className="space-y-4">
            <AnalyticsItem label="Eye Contact" value="85%" trend="+8%" />
            <AnalyticsItem label="Posture Score" value="90%" trend="Excellent" />
            <AnalyticsItem label="Smile Frequency" value="8 times" trend="Natural" />
            <AnalyticsItem label="Stress Detected" value="Low" trend="Calm" />
          </div>
        </Card>
      </div>

      {/* AI Feedback */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4">Last Interview Feedback</h2>
        <div className="space-y-4">
          <FeedbackCard
            category="Strengths"
            items={[
              'Clear and concise explanations',
              'Good problem-solving approach',
              'Professional demeanor maintained',
            ]}
            color="green"
          />
          <FeedbackCard
            category="Areas to Improve"
            items={[
              'Avoid saying "um" and "uh" - practice pausing instead',
              'Provide more examples from your projects',
              'Work on System Design communication',
            ]}
            color="yellow"
          />
          <FeedbackCard
            category="Action Items"
            items={[
              'Practice 10 more system design problems',
              'Record yourself and review 3 times',
              'Retry this interview in 2 days',
            ]}
            color="blue"
          />
        </div>
      </Card>

      {/* Interview Tips */}
      <Card className="glass-effect p-6 border-l-4 border-accent">
        <h2 className="font-semibold mb-4">💡 Interview Preparation Tips</h2>
        <ul className="space-y-2 text-sm">
          <li className="flex gap-2">
            <span className="text-accent">→</span>
            <span>Always think aloud - interviewers want to hear your thought process</span>
          </li>
          <li className="flex gap-2">
            <span className="text-accent">→</span>
            <span>Ask clarifying questions before jumping to solve</span>
          </li>
          <li className="flex gap-2">
            <span className="text-accent">→</span>
            <span>Use STAR method for behavioral questions</span>
          </li>
          <li className="flex gap-2">
            <span className="text-accent">→</span>
            <span>Practice in real conditions - use webcam, microphone</span>
          </li>
          <li className="flex gap-2">
            <span className="text-accent">→</span>
            <span>Maintain eye contact with camera - shows confidence</span>
          </li>
        </ul>
      </Card>

      {/* Question Bank */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4">Common Questions You'll Face</h2>
        <div className="space-y-3">
          <QuestionBankItem
            category="System Design"
            questions={['Design Twitter', 'Build a URL shortener', 'Caching system']}
          />
          <QuestionBankItem
            category="DSA"
            questions={['LRU Cache', 'Minimum Window Substring', 'Merge K Sorted Lists']}
          />
          <QuestionBankItem
            category="Behavioral"
            questions={['Tell about yourself', 'Your biggest failure', 'Why this company?']}
          />
        </div>
      </Card>
    </div>
  )
}

function InterviewOption({ type, questions, duration, description }: any) {
  return (
    <Card className="p-4 cursor-pointer hover:border-accent/50 transition-all">
      <p className="font-medium mb-1">{type}</p>
      <p className="text-xs text-foreground/60 mb-3">{description}</p>
      <div className="space-y-1 text-xs text-foreground/60 mb-3">
        <p>• {questions} questions</p>
        <p>• {duration}</p>
      </div>
      <Button size="sm" className="w-full bg-gradient-to-r from-primary to-accent">
        Start
      </Button>
    </Card>
  )
}

function InterviewSession({ date, type, score, feedback }: any) {
  return (
    <div className="p-4 rounded-lg bg-card/50 border border-border">
      <div className="flex justify-between items-start mb-2">
        <div>
          <p className="font-medium">{type} Interview</p>
          <p className="text-xs text-foreground/60">{date}</p>
        </div>
        <Badge className="bg-accent/30 text-accent text-lg font-bold px-3 py-1">{score}%</Badge>
      </div>
      <p className="text-sm text-foreground/60">Feedback: {feedback}</p>
    </div>
  )
}

function AnalyticsItem({ label, value, trend, negative }: any) {
  return (
    <div className="flex justify-between items-center p-3 rounded-lg bg-card/50">
      <div>
        <p className="text-sm font-medium">{label}</p>
      </div>
      <div className="text-right">
        <p className="font-bold">{value}</p>
        <p className={`text-xs ${negative ? 'text-yellow-400' : 'text-green-400'}`}>{trend}</p>
      </div>
    </div>
  )
}

function FeedbackCard({ category, items, color }: any) {
  const borderColor = color === 'green' ? 'border-green-400/30' : color === 'yellow' ? 'border-yellow-400/30' : 'border-blue-400/30'
  return (
    <div className={`p-4 rounded-lg bg-card/50 border ${borderColor}`}>
      <p className={`font-medium mb-2 ${color === 'green' ? 'text-green-400' : color === 'yellow' ? 'text-yellow-400' : 'text-blue-400'}`}>
        {category}
      </p>
      <ul className="space-y-1">
        {items.map((item: string, idx: number) => (
          <li key={idx} className="text-sm text-foreground/80 flex gap-2">
            <span className="text-foreground/60">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function QuestionBankItem({ category, questions }: any) {
  return (
    <Card className="p-4 bg-card/50">
      <h3 className="font-medium mb-3">{category}</h3>
      <div className="flex flex-wrap gap-2">
        {questions.map((q: string, idx: number) => (
          <Badge key={idx} variant="secondary" className="cursor-pointer hover:bg-primary/30">
            {q}
          </Badge>
        ))}
      </div>
    </Card>
  )
}
