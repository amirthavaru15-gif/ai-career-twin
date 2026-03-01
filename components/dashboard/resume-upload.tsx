'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Upload, FileText, Zap, X, CheckCircle, AlertCircle } from 'lucide-react'

interface UploadedResume {
  name: string
  size: number
  uploadedAt: string
  score: number
  atsScore: number
}

export function ResumeUpload() {
  const [isDragging, setIsDragging] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [uploadedResumes, setUploadedResumes] = useState<UploadedResume[]>([
    {
      name: 'Resume_v1.pdf',
      size: 245,
      uploadedAt: '2024-02-25',
      score: 85,
      atsScore: 92,
    },
  ])
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const validateFile = (selectedFile: File): boolean => {
    const maxSize = 5 * 1024 * 1024 // 5MB
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
    
    if (selectedFile.size > maxSize) {
      setError('File size must be less than 5MB')
      return false
    }
    
    if (!allowedTypes.includes(selectedFile.type)) {
      setError('Only PDF and DOCX files are supported')
      return false
    }
    
    return true
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    setError(null)

    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile && validateFile(droppedFile)) {
      setFile(droppedFile)
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null)
    const selectedFile = e.target.files?.[0]
    if (selectedFile && validateFile(selectedFile)) {
      setFile(selectedFile)
    }
  }

  const handleUpload = async () => {
    if (!file) return

    setIsProcessing(true)
    
    // Simulate file processing
    setTimeout(() => {
      const newResume: UploadedResume = {
        name: file.name,
        size: Math.round(file.size / 1024),
        uploadedAt: new Date().toISOString().split('T')[0],
        score: Math.floor(Math.random() * (95 - 75) + 75),
        atsScore: Math.floor(Math.random() * (98 - 85) + 85),
      }
      
      setUploadedResumes([newResume, ...uploadedResumes])
      setFile(null)
      setIsProcessing(false)
      
      // Clear file input
      const input = document.getElementById('resume-input') as HTMLInputElement
      if (input) input.value = ''
    }, 2000)
  }

  const handleRemoveResume = (index: number) => {
    setUploadedResumes(uploadedResumes.filter((_, i) => i !== index))
  }

  const clearFile = () => {
    setFile(null)
    setError(null)
    const input = document.getElementById('resume-input') as HTMLInputElement
    if (input) input.value = ''
  }

  return (
    <div className="space-y-6">
      {/* Upload Section */}
      <Card className="glass-effect p-8 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-40 h-40 bg-accent/10 rounded-full blur-3xl -mr-20 -mt-20" />
        
        <div className="relative">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-accent/20">
              <Upload className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Upload Your Resume</h2>
              <p className="text-sm text-foreground/60">AI-powered analysis with smart feedback</p>
            </div>
          </div>

          {/* Upload Area */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer ${
              isDragging
                ? 'border-accent bg-accent/5'
                : 'border-border hover:border-accent/50 hover:bg-accent/5'
            }`}
          >
            <input
              id="resume-input"
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileSelect}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />

            {!file ? (
              <>
                <FileText className="w-12 h-12 text-accent/60 mx-auto mb-3" />
                <p className="text-lg font-medium mb-1">Drag & drop your resume</p>
                <p className="text-sm text-foreground/60 mb-4">or click to browse (PDF, DOCX up to 5MB)</p>
                <Badge variant="outline" className="bg-accent/10 border-accent/30">Supported: PDF, DOCX</Badge>
              </>
            ) : (
              <>
                <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-3" />
                <p className="text-lg font-medium text-green-400 mb-2">{file.name}</p>
                <p className="text-sm text-foreground/60 mb-4">{(file.size / 1024).toFixed(2)} KB</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearFile}
                  className="mr-2 border-border hover:bg-background"
                >
                  <X className="w-4 h-4 mr-1" />
                  Clear
                </Button>
              </>
            )}
          </div>

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-400">{error}</p>
            </div>
          )}

          {/* Upload Button */}
          <div className="mt-6 flex gap-3 justify-center">
            <Button
              onClick={handleUpload}
              disabled={!file || isProcessing}
              className="bg-gradient-to-r from-primary to-accent text-background hover:shadow-lg hover:shadow-accent/20 disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 rounded-full border-2 border-background border-t-accent animate-spin mr-2" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 mr-2" />
                  Analyze Resume
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>

      {/* Previously Uploaded Resumes */}
      {uploadedResumes.length > 0 && (
        <Card className="glass-effect p-6">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="w-5 h-5 text-accent" />
            <h3 className="text-lg font-semibold">Your Resumes ({uploadedResumes.length})</h3>
          </div>

          <div className="space-y-3">
            {uploadedResumes.map((resume, index) => (
              <div
                key={index}
                className="p-4 rounded-lg bg-card/50 border border-border hover:border-accent/30 transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-4 h-4 text-accent flex-shrink-0" />
                      <p className="font-medium truncate">{resume.name}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-foreground/60">
                      <span>{resume.size} KB</span>
                      <span>•</span>
                      <span>Uploaded: {resume.uploadedAt}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 flex-shrink-0">
                    <div className="text-right">
                      <div className="text-sm font-semibold text-accent">{resume.score}/100</div>
                      <div className="text-xs text-foreground/60">Resume Score</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-green-400">{resume.atsScore}%</div>
                      <div className="text-xs text-foreground/60">ATS Score</div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveResume(index)}
                      className="text-foreground/60 hover:text-red-400 hover:bg-red-500/10"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="mt-3 pt-3 border-t border-border/50 flex gap-4 text-xs">
                  <div>
                    <span className="text-foreground/60">Readiness: </span>
                    <Badge className="ml-1 bg-green-400/20 text-green-400">Excellent</Badge>
                  </div>
                  <div>
                    <span className="text-foreground/60">Format: </span>
                    <Badge className="ml-1 bg-accent/20 text-accent">Optimized</Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Smart Features */}
      <Card className="glass-effect p-6 bg-gradient-to-r from-primary/5 to-accent/5">
        <h3 className="font-semibold mb-4">AI Analysis Includes</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <FeatureItem icon="📊" text="Resume Strength Score (0-100)" />
          <FeatureItem icon="🔍" text="ATS Compatibility Check" />
          <FeatureItem icon="🎯" text="Skill Gap Detection" />
          <FeatureItem icon="✍️" text="Content Authenticity Verification" />
          <FeatureItem icon="💡" text="Personalized Improvement Tips" />
          <FeatureItem icon="⚡" text="Real-time Scoring Updates" />
        </div>
      </Card>
    </div>
  )
}

function FeatureItem({ icon, text }: { icon: string; text: string }) {
  return (
    <div className="flex items-center gap-3 p-2">
      <span className="text-xl">{icon}</span>
      <span className="text-sm">{text}</span>
    </div>
  )
}
