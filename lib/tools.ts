export interface Tool {
  id: string
  title: string
  description: string
  longDescription: string
  icon: string
  category: string
  badges: string[]
  status?: "available" | "coming-soon" | "beta"
  features?: string[]
}

export const tools: Tool[] = [
  {
    id: "cert-health-monitor",
    title: "Certificate Health Monitor",
    description: "Track expiration dates and certificate health across your team to avoid last-minute deployment scrambles.",
    longDescription: "Keep track of all your iOS certificates and provisioning profiles in one place. Get alerts before they expire and avoid last-minute scrambles. View all certificates with expiration dates, visual alerts for certificates expiring within 30/60/90 days, and team certificate audit capabilities.",
    icon: "🔒",
    category: "Certificates & Provisioning",
    badges: ["Security", "Essential", "Beginner"],
    status: "coming-soon",
    features: [
      "Visual dashboard of all certificates",
      "Expiration alerts (30/60/90 days)",
      "Team certificate audit",
      "Profile-to-app mapping",
      "One-click renewal reminders"
    ]
  },
  {
    id: "profile-cleanup",
    title: "Provisioning Profile Cleanup",
    description: "Scan and clean up duplicate, expired, or unused provisioning profiles cluttering your development environment.",
    longDescription: "Xcode's profile management can become overwhelming with hundreds of profiles. This tool helps you scan, identify, and safely remove duplicate, expired, or unused provisioning profiles. Export your profile inventory and see before/after comparisons.",
    icon: "🧹",
    category: "Certificates & Provisioning",
    badges: ["Cleanup", "Essential", "Intermediate"],
    status: "coming-soon",
    features: [
      "Scan installed profiles",
      "Identify duplicates and expired profiles",
      "Bulk delete with safety checks",
      "Export inventory as CSV/JSON",
      "Before/after comparison reports"
    ]
  },
  {
    id: "testflight-automator",
    title: "TestFlight Distribution Automator",
    description: "Manage testers, builds, and distribution groups in one place. Save hours on repetitive App Store Connect tasks.",
    longDescription: "Streamline your TestFlight distribution workflow with batch tester management, automatic group assignment, and build notes templates. Aggregate feedback from testers in a unified dashboard.",
    icon: "✈️",
    category: "App Store & TestFlight",
    badges: ["Automation", "TestFlight", "Intermediate"],
    status: "coming-soon",
    features: [
      "Batch tester management",
      "Auto group assignment rules",
      "Build notes templates",
      "Distribution scheduler",
      "Feedback aggregator dashboard"
    ]
  },
  {
    id: "asc-metadata-manager",
    title: "App Store Connect Metadata Manager",
    description: "Bulk edit app metadata across languages, track screenshots, and manage version changes with ease.",
    longDescription: "Managing App Store metadata across multiple languages is tedious. This tool lets you bulk edit metadata, organize screenshots, compare versions, track rejections, and generate privacy nutrition labels.",
    icon: "📝",
    category: "App Store & TestFlight",
    badges: ["Metadata", "Localization", "Advanced"],
    status: "coming-soon",
    features: [
      "Bulk metadata editing",
      "Screenshot slot organizer",
      "Version comparison tool",
      "Rejection tracker with notes",
      "Privacy label generator"
    ]
  },
  {
    id: "project-conflict-resolver",
    title: "Project Conflict Resolver",
    description: "Visual diff tool for .pbxproj files with automatic conflict resolution suggestions for merge conflicts.",
    longDescription: "Xcode project file conflicts are notoriously difficult to resolve. This tool provides a visual, human-readable diff for .pbxproj files, automatic conflict resolution suggestions, and integration with tools like Kintsugi.",
    icon: "🔀",
    category: "Project Management",
    badges: ["Git", "Automation", "Advanced"],
    status: "coming-soon",
    features: [
      "Human-readable pbxproj diff",
      "Auto conflict resolution",
      "Kintsugi integration",
      "Pre-commit hook generator",
      "Safe-to-merge analyzer"
    ]
  },
  {
    id: "swiftpm-dependency-scanner",
    title: "SwiftPM Dependency Health Dashboard",
    description: "Visualize your dependency tree, check for updates, and identify security vulnerabilities in Swift packages.",
    longDescription: "Keep your Swift Package Manager dependencies healthy. Visualize the entire dependency tree, check for outdated packages, scan for security vulnerabilities, and manage Package.resolved backups.",
    icon: "📦",
    category: "Project Management",
    badges: ["Dependencies", "Security", "Advanced"],
    status: "coming-soon",
    features: [
      "Dependency tree visualization",
      "Outdated package checker",
      "Security vulnerability scanner",
      "Package.resolved backup/restore",
      "License compliance checker"
    ]
  },
  {
    id: "screenshot-automation",
    title: "Screenshot Automation Dashboard",
    description: "Generate App Store screenshots across all devices and languages with Fastlane snapshot integration.",
    longDescription: "Automate the tedious process of generating App Store screenshots. Configure Fastlane snapshot visually, generate UI test scripts, preview device/language matrices, and upload directly to App Store Connect.",
    icon: "📸",
    category: "Automation & CI/CD",
    badges: ["Screenshots", "Fastlane", "Intermediate"],
    status: "coming-soon",
    features: [
      "Fastlane snapshot wizard",
      "UI test script generator",
      "Device/language matrix preview",
      "Screenshot quality validator",
      "Direct ASC upload",
      "Frame template library"
    ]
  },
  {
    id: "fastlane-config-generator",
    title: "Fastlane Configuration Generator",
    description: "Visual lane builder for Fastlane with pre-built templates and error decoder for common issues.",
    longDescription: "Make Fastlane accessible to iOS developers who don't know Ruby. Visual drag-and-drop workflow builder, pre-built templates, Fastfile syntax validator, and plain English error decoder.",
    icon: "⚡",
    category: "Automation & CI/CD",
    badges: ["Fastlane", "Automation", "Intermediate"],
    status: "coming-soon",
    features: [
      "Visual lane builder",
      "Pre-built templates",
      "Fastfile syntax validator",
      "Dependency version checker",
      "Error decoder",
      "CI/CD integration tester"
    ]
  },
  {
    id: "cicd-health-monitor",
    title: "CI/CD Health Monitor",
    description: "Monitor pipeline status, analyze build times, and detect failure patterns across GitHub Actions and Xcode Cloud.",
    longDescription: "Keep your CI/CD pipelines healthy with unified monitoring across GitHub Actions, Xcode Cloud, and other platforms. Track build times, detect failure patterns, check Xcode compatibility, and calculate costs.",
    icon: "🏥",
    category: "Automation & CI/CD",
    badges: ["CI/CD", "Monitoring", "Advanced"],
    status: "coming-soon",
    features: [
      "Multi-platform pipeline dashboard",
      "Build time trend analysis",
      "Failure pattern detector",
      "Xcode version compatibility checker",
      "Signing credential health check",
      "Build cost calculator"
    ]
  },
  {
    id: "build-config-auditor",
    title: "Build Configuration Auditor",
    description: "Compare build settings across schemes, detect configuration drift, and validate .xcconfig files.",
    longDescription: "Prevent build configuration issues by auditing settings across schemes and targets. Detect drift, generate .xcconfig files with best practices, standardize team settings, and highlight dangerous configurations.",
    icon: "⚙️",
    category: "Project Management",
    badges: ["Configuration", "Quality", "Advanced"],
    status: "coming-soon",
    features: [
      "Cross-scheme settings comparison",
      "Configuration drift detection",
      ".xcconfig generator",
      "Team settings export/import",
      "Environment-specific templates",
      "Dangerous settings detector"
    ]
  },
  {
    id: "svg-to-swiftui",
    title: "SVG to SwiftUI Converter",
    description: "Convert SVG files to SwiftUI Shape code with customizable options and live preview.",
    longDescription: "Transform SVG files into native SwiftUI Shape code instantly. Upload an SVG and get clean, customizable SwiftUI code with live preview. Perfect for integrating custom icons and graphics into your SwiftUI projects without third-party dependencies.",
    icon: "🎨",
    category: "Development Tools",
    badges: ["SwiftUI", "Converter", "Beginner"],
    status: "coming-soon",
    features: [
      "Drag-and-drop SVG upload",
      "Clean SwiftUI Shape output",
      "Live preview",
      "Customizable colors and sizing",
      "Copy code with one click",
      "Support for complex paths"
    ]
  }
]

export const categories = [
  "Certificates & Provisioning",
  "App Store & TestFlight",
  "Project Management",
  "Automation & CI/CD",
  "Development Tools"
]

export function getToolsByCategory(category: string): Tool[] {
  return tools.filter(tool => tool.category === category)
}

export function getToolById(id: string): Tool | undefined {
  return tools.find(tool => tool.id === id)
}
