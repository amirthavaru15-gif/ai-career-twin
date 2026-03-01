'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { MessageCircle, Send, Lightbulb } from 'lucide-react'

const mentorResponses = {
  'skill': {
    prompt: 'What skill should I learn next?',
    response: 'Based on your profile, you should prioritize: 1) System Design (High impact +18%) 2) Advanced SQL (Medium impact +12%) 3) React Hooks (Medium impact +10%). Focus on System Design first as it boosts placement probability by 18%.',
    tips: ['Top companies ask this in interviews', 'Learn with real-world projects', 'Practice before moving on']
  },
  'match': {
    prompt: 'Why is my match score low?',
    response: 'Your match score is 65% for Data Engineer role. Key gaps: Missing Apache Spark (+15%), Limited Big Data experience (+12%), No cloud certifications (+8%). These three areas account for 35% gap. Upskilling on these can boost your score to 82%.',
    tips: ['Certifications matter for this role', 'Build real-time projects', 'Learn distributed systems']
  },
  'improve': {
    prompt: 'How do I improve for Data Analyst role?',
    response: 'Your readiness for Data Analyst: 72%. Action plan: 1) Master SQL queries (2 weeks, +12%) 2) Tableau certification (3 weeks, +10%) 3) Build portfolio project (4 weeks, +8%). Total time: 9 weeks to reach 90% readiness. Start with SQL as other skills depend on it.',
    tips: ['Use real datasets', 'Build dashboards', 'Learn storytelling with data']
  },
  'default': {
    prompt: 'Ask me anything about your career!',
    response: 'I\'m your AI Career Mentor powered by placement prediction AI. I can help you with: 1) Skill recommendations 2) Career path guidance 3) Interview preparation 4) Resume improvements 5) Placement probability analysis. What would you like to know?',
    tips: ['Ask about specific roles', 'Get ROI calculations', 'Learn from batch trends']
  }
}

export function CareerMentor() {
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([
    {
      role: 'mentor',
      content: 'Hi! I\'m your AI Career Mentor. Ask me about skills, roles, interview prep, or your placement journey. How can I help you today?'
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSendMessage = () => {
    if (!input.trim()) return

    const userMessage = input.toLowerCase()
    setMessages(prev => [...prev, { role: 'user', content: input }])
    setInput('')
    setIsLoading(true)

    setTimeout(() => {
      let response = mentorResponses.default
      if (userMessage.includes('skill')) response = mentorResponses.skill
      if (userMessage.includes('match')) response = mentorResponses.match
      if (userMessage.includes('improve')) response = mentorResponses.improve

      setMessages(prev => [...prev, { role: 'mentor', content: response.response }])
      setIsLoading(false)
    }, 800)
  }

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <MessageCircle className="w-8 h-8 text-accent" />
        <h1 className="text-3xl font-bold gradient-text">AI Career Mentor</h1>
      </div>

      <Card className="glass-effect h-96 overflow-y-auto space-y-4 p-6 border border-border/40">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-xs px-4 py-3 rounded-lg ${
                msg.role === 'user'
                  ? 'bg-primary text-background rounded-br-none'
                  : 'bg-card border border-border rounded-bl-none'
              }`}
            >
              <p className="text-sm">{msg.content}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-card border border-border px-4 py-3 rounded-lg">
              <div className="flex gap-2">
                <div className="w-2 h-2 bg-accent rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-accent rounded-full animate-bounce delay-100"></div>
                <div className="w-2 h-2 bg-accent rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          </div>
        )}
      </Card>

      <div className="flex gap-2">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Ask about skills, roles, interview prep..."
          className="bg-input border-border/40"
        />
        <Button
          onClick={handleSendMessage}
          className="bg-gradient-to-r from-primary to-accent text-background hover:shadow-lg hover:shadow-accent/20"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { q: 'What skill should I learn next?', icon: Lightbulb },
          { q: 'Why is my match score low?', icon: Lightbulb },
          { q: 'How do I improve for my target role?', icon: Lightbulb }
        ].map((item, idx) => (
          <Card
            key={idx}
            className="glass-effect p-4 cursor-pointer hover:border-accent/50 transition-all"
            onClick={() => {
              setInput(item.q)
              setTimeout(() => {
                const btn = document.querySelector('button[data-send]')
                ;(btn as any)?.click?.()
              }, 0)
            }}
          >
            <p className="text-sm text-foreground/80">{item.q}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
