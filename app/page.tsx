'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/sidebar'
import { Dashboard } from '@/components/dashboard/dashboard'
import { SkillGap } from '@/components/dashboard/skill-gap'
import { ResumeAnalysis } from '@/components/dashboard/resume-analysis'
import { PlacementProbability } from '@/components/dashboard/placement-probability'
import { CareerTwin } from '@/components/dashboard/career-twin'
import { MockInterview } from '@/components/dashboard/mock-interview'
import { LearningRoadmap } from '@/components/dashboard/learning-roadmap'
import { RecruiterDashboard } from '@/components/dashboard/recruiter-dashboard'
import { AdminDashboard } from '@/components/dashboard/admin-dashboard'
import { CareerMentor } from '@/components/dashboard/career-mentor'
import { SkillPassport } from '@/components/dashboard/skill-passport'
import { BiasTest } from '@/components/dashboard/bias-test'
import { PeerBenchmark } from '@/components/dashboard/peer-benchmark'
import { SkillROI } from '@/components/dashboard/skill-roi'
import { FailureRecovery } from '@/components/dashboard/failure-recovery'
import { PlacementSimulation } from '@/components/dashboard/placement-simulation'

export default function Home() {
  const [currentPage, setCurrentPage] = useState('overview')

  const renderPage = () => {
    switch (currentPage) {
      case 'overview':
        return <Dashboard />
      case 'skill-gap':
        return <SkillGap />
      case 'resume':
        return <ResumeAnalysis />
      case 'placement':
        return <PlacementProbability />
      case 'career-twin':
        return <CareerTwin />
      case 'interview':
        return <MockInterview />
      case 'roadmap':
        return <LearningRoadmap />
      case 'recruiter':
        return <RecruiterDashboard />
      case 'admin':
        return <AdminDashboard />
      case 'mentor':
        return <CareerMentor />
      case 'passport':
        return <SkillPassport />
      case 'bias-test':
        return <BiasTest />
      case 'peer-benchmark':
        return <PeerBenchmark />
      case 'skill-roi':
        return <SkillROI />
      case 'failure-recovery':
        return <FailureRecovery />
      case 'placement-simulation':
        return <PlacementSimulation />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-1 overflow-auto">
        {renderPage()}
      </main>
    </div>
  )
}
