# Paolo's ToolBelt

A curated collection of tools designed to help Swift developers manage tedious tasks and workflows outside of Xcode.

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38bdf8)

## Overview

Swift Toolbelt provides web-based tools to address common pain points that iOS/Swift developers face:

- 🔒 **Certificate & Profile Management** - Track expirations and clean up provisioning profiles
- ✈️ **TestFlight & App Store Connect** - Automate distribution and metadata management
- 📦 **Project Management** - Resolve pbxproj conflicts and manage dependencies
- ⚡ **CI/CD & Automation** - Monitor pipelines and generate Fastlane configs
- 🎨 **Development Tools** - Convert SVG to SwiftUI and more

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/romanpaolo/swift-toolbelt.git
cd swift-toolbelt

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
swift-toolbelt/
├── app/              # Next.js App Router pages
├── components/       # React components
│   ├── ui/          # ShadCN UI components
│   └── ...          # Custom components
├── lib/             # Utilities and data
│   ├── tools.ts     # Tool definitions
│   └── utils.ts     # Helper functions
└── public/          # Static assets
```

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/) (Radix UI primitives)
- **Icons**: [Lucide React](https://lucide.dev/)

## Available Tools

All tools are currently in "Coming Soon" status and will be implemented progressively:

1. Certificate Health Monitor
2. Provisioning Profile Cleanup Assistant
3. TestFlight Distribution Automator
4. App Store Connect Metadata Manager
5. Project Conflict Resolver
6. SwiftPM Dependency Health Dashboard
7. Screenshot Automation Dashboard
8. Fastlane Configuration Generator
9. CI/CD Health Monitor
10. Build Configuration Auditor
11. SVG to SwiftUI Converter

## Development

### Commands

```bash
npm run dev      # Start development server (with Turbopack)
npm run build    # Build for production
npm run start    # Start production server
```

### Adding New Tools

1. Add tool definition to `/lib/tools.ts`
2. Tool will automatically appear on the homepage
3. When ready to implement, create route in `/app/tools/[tool-id]`
4. Update tool status from "coming-soon" to "available"

See [CLAUDE.md](./CLAUDE.md) for detailed development guidelines.

## Contributing

Contributions are welcome! Please feel free to submit issues and pull requests.

## License

ISC

## Acknowledgments

- UI/UX inspiration from [Claude Skills](https://claudeskills.info/skills/)
- Built with [ShadCN UI](https://ui.shadcn.com/)
- Powered by [Next.js](https://nextjs.org/)
