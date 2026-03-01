import { Zap } from 'lucide-react'

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-lg blur opacity-75" />
        <div className="relative bg-sidebar-primary rounded-lg p-2">
          <Zap className="w-6 h-6 text-sidebar-primary-foreground" />
        </div>
      </div>
      <div>
        <h1 className="text-lg font-bold gradient-text">CareerOS</h1>
        <p className="text-xs text-sidebar-foreground/60">AI Career Platform</p>
      </div>
    </div>
  )
}
