"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"
import type { Tool } from "@/lib/tools"

interface ToolDialogProps {
  tool: Tool
  isOpen: boolean
  onClose: () => void
}

export function ToolDialog({ tool, isOpen, onClose }: ToolDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">{tool.icon}</span>
            <div className="flex-1">
              <DialogTitle className="text-2xl">{tool.title}</DialogTitle>
              <div className="flex gap-2 mt-2">
                {tool.badges.map((badge) => (
                  <Badge key={badge} variant="outline" className="text-xs">
                    {badge}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
          <DialogDescription className="text-base leading-relaxed pt-4">
            {tool.longDescription}
          </DialogDescription>
        </DialogHeader>

        {tool.features && tool.features.length > 0 && (
          <div className="space-y-4 mt-6">
            <h3 className="font-semibold text-lg">Key Features</h3>
            <ul className="space-y-3">
              {tool.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                  <span className="text-sm text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex gap-3 mt-6 pt-6 border-t">
          {tool.status === "coming-soon" ? (
            <Button disabled className="flex-1">
              Coming Soon
            </Button>
          ) : tool.status === "beta" ? (
            <Button className="flex-1">Try Beta</Button>
          ) : (
            <Button className="flex-1">Launch Tool</Button>
          )}
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
