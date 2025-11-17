import { ToolCard } from "@/components/tool-card"
import { categories, getToolsByCategory } from "@/lib/tools"

export default function Home() {
  return (
    <div className="container px-4 md:px-6 lg:px-8 max-w-7xl mx-auto py-12">
      {/* Hero Section */}
      <section className="mb-16 text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
          Swift Developer Productivity Tools
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          A curated collection of tools to handle the tedious tasks that slow down Swift developers.
          From certificate management to CI/CD automation.
        </p>
      </section>

      {/* Tools by Category */}
      <section id="tools" className="space-y-16">
        {categories.map((category) => {
          const categoryTools = getToolsByCategory(category)

          if (categoryTools.length === 0) return null

          return (
            <div key={category} className="space-y-6">
              <div className="border-b pb-4">
                <h2 className="text-3xl font-semibold tracking-tight">
                  {category}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {categoryTools.length} {categoryTools.length === 1 ? 'tool' : 'tools'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categoryTools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>
            </div>
          )
        })}
      </section>

      {/* About Section */}
      <section id="about" className="mt-24 pt-16 border-t">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h2 className="text-3xl font-semibold tracking-tight">
            About This Project
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Paolo&apos;s ToolBelt was created to address the common pain points Swift developers face
            outside of Xcode. Whether it&apos;s dealing with provisioning profiles, managing TestFlight
            distributions, or configuring CI/CD pipelines, these tools are designed to save you time
            and frustration.
          </p>
          <p className="text-sm text-muted-foreground">
            All tools are currently in development. Check back soon for updates!
          </p>
        </div>
      </section>
    </div>
  )
}
