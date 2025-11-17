"use client"

import { useState } from "react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ToolDialog } from "@/components/tool-dialog"
import type { Tool } from "@/lib/tools"

interface ToolCardProps {
  tool: Tool
}

export function ToolCard({ tool }: ToolCardProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  return (
    <>
      <Card
        className="transition-all duration-200 hover:shadow-lg hover:-translate-y-1 cursor-pointer group"
        onClick={() => setIsDialogOpen(true)}
      >
        <CardHeader>
          <div className="flex items-start gap-4">
            <Avatar className="h-12 w-12 text-2xl">
              <AvatarFallback className="bg-primary/10 text-primary text-2xl">
                {tool.icon}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-1">
              <CardTitle className="text-xl group-hover:text-primary transition-colors">
                {tool.title}
              </CardTitle>
              {tool.status === "coming-soon" && (
                <Badge variant="secondary" className="text-xs">
                  Coming Soon
                </Badge>
              )}
              {tool.status === "beta" && (
                <Badge variant="outline" className="text-xs">
                  Beta
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <CardDescription className="text-sm leading-relaxed">
            {tool.description}
          </CardDescription>
          <div className="flex flex-wrap gap-2">
            {tool.badges.map((badge) => (
              <Badge key={badge} variant="outline" className="text-xs">
                {badge}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <ToolDialog
        tool={tool}
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
      />
    </>
  )
}
