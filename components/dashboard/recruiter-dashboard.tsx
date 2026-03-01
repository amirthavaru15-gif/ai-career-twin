'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Users, Search, Star, MapPin, Briefcase } from 'lucide-react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

export function RecruiterDashboard() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Users className="w-8 h-8 text-accent" />
          <h1 className="text-3xl font-bold gradient-text">Recruiter Dashboard</h1>
        </div>
        <p className="text-foreground/60">Find and evaluate top talent with AI-powered insights</p>
      </div>

      {/* Search Bar */}
      <Card className="glass-effect p-6">
        <div className="flex gap-4 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-foreground/40" />
            <Input
              placeholder="Search candidates..."
              className="pl-10 bg-input border-border"
            />
          </div>
          <Button className="bg-gradient-to-r from-primary to-accent">Search</Button>
        </div>

        {/* Filters */}
        <div className="flex gap-3 flex-wrap">
          <FilterBadge label="Role: Backend" />
          <FilterBadge label="CGPA: 8+" />
          <FilterBadge label="Skills: DSA" />
          <FilterBadge label="Clear All" variant />
        </div>
      </Card>

      {/* Top Candidates */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4">Top Matched Candidates</h2>
        <div className="space-y-3">
          <CandidateCard
            name="Rajesh Kumar"
            role="Backend Engineer"
            match={92}
            skills={['Python', 'Node.js', 'PostgreSQL']}
            salary="24 LPA"
            location="Mumbai"
          />
          <CandidateCard
            name="Priya Singh"
            role="Full Stack"
            match={88}
            skills={['React', 'Node.js', 'AWS']}
            salary="22 LPA"
            location="Delhi"
          />
          <CandidateCard
            name="Arjun Patel"
            role="Backend Engineer"
            match={85}
            skills={['Java', 'Spring Boot', 'MySQL']}
            salary="23 LPA"
            location="Bangalore"
          />
          <CandidateCard
            name="Sarah Ahmed"
            role="Data Engineer"
            match={82}
            skills={['Python', 'SQL', 'Spark']}
            salary="25 LPA"
            location="Pune"
          />
        </div>
      </Card>

      {/* Detailed Candidates Table */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4">All Candidates</h2>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead>Name</TableHead>
                <TableHead>Match %</TableHead>
                <TableHead>Resume Score</TableHead>
                <TableHead>Interview</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { name: 'Rajesh Kumar', match: 92, resume: 85, interview: 78, status: 'Shortlisted' },
                { name: 'Priya Singh', match: 88, resume: 82, interview: 82, status: 'Shortlisted' },
                { name: 'Arjun Patel', match: 85, resume: 80, interview: 75, status: 'In Review' },
                { name: 'Sarah Ahmed', match: 82, resume: 88, interview: 80, status: 'In Review' },
                { name: 'Nikhil Desai', match: 78, resume: 75, interview: 72, status: 'Pending' },
              ].map((candidate, idx) => (
                <TableRow key={idx} className="border-border hover:bg-card/30">
                  <TableCell className="font-medium">{candidate.name}</TableCell>
                  <TableCell>
                    <Badge className="bg-accent/30 text-accent">{candidate.match}%</Badge>
                  </TableCell>
                  <TableCell>{candidate.resume}/100</TableCell>
                  <TableCell>{candidate.interview}/100</TableCell>
                  <TableCell>
                    <Badge className={
                      candidate.status === 'Shortlisted' ? 'bg-green-400/20 text-green-400' :
                      candidate.status === 'In Review' ? 'bg-yellow-400/20 text-yellow-400' :
                      'bg-foreground/20 text-foreground'
                    }>
                      {candidate.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="outline">View</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Quick Filters */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4">Quick Filters</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FilterCard title="Ready to Interview" count={12} color="accent" />
          <FilterCard title="Need Upskilling" count={8} color="yellow" />
          <FilterCard title="Perfect Match" count={5} color="green" />
        </div>
      </Card>
    </div>
  )
}

function FilterBadge({ label, variant }: any) {
  return (
    <Badge className={variant ? 'bg-accent/30 text-accent cursor-pointer' : 'bg-primary/30 text-primary'}>
      {label}
    </Badge>
  )
}

interface CandidateCardProps {
  name: string
  role: string
  match: number
  skills: string[]
  salary: string
  location: string
}

function CandidateCard({ name, role, match, skills, salary, location }: CandidateCardProps) {
  return (
    <Card className="p-4 bg-card/50 border border-border hover:border-accent/50 transition-all cursor-pointer">
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="font-semibold">{name}</p>
          <p className="text-sm text-foreground/60 flex items-center gap-1">
            <Briefcase className="w-4 h-4" />
            {role}
          </p>
        </div>
        <Badge className="bg-accent/30 text-accent text-lg font-bold">{match}%</Badge>
      </div>

      <div className="flex gap-4 text-sm mb-3">
        <div className="flex items-center gap-1 text-foreground/60">
          <MapPin className="w-4 h-4" />
          {location}
        </div>
        <div className="text-accent font-medium">{salary}</div>
      </div>

      <div className="flex flex-wrap gap-2">
        {skills.map((skill, idx) => (
          <Badge key={idx} variant="secondary" className="text-xs">
            {skill}
          </Badge>
        ))}
      </div>

      <div className="mt-3 flex gap-2">
        <Button size="sm" className="flex-1 bg-gradient-to-r from-primary to-accent text-xs">
          View Profile
        </Button>
        <Button size="sm" variant="outline" className="text-xs">
          <Star className="w-3 h-3" />
        </Button>
      </div>
    </Card>
  )
}

function FilterCard({ title, count, color }: any) {
  const bgColor = color === 'accent' ? 'from-accent/10 to-primary/10' :
                  color === 'yellow' ? 'from-yellow-400/10 to-orange-400/10' :
                  'from-green-400/10 to-emerald-400/10'

  return (
    <Card className={`p-4 bg-gradient-to-br ${bgColor} border border-border cursor-pointer hover:border-foreground/30`}>
      <p className="text-sm text-foreground/60 mb-1">{title}</p>
      <p className="text-3xl font-bold">{count}</p>
    </Card>
  )
}
