# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Swift Toolbelt is a Next.js web application designed to help Swift developers manage tedious tasks and workflows outside of Xcode. The app provides a curated list of common pain points Swift developers face and tools to address them.

## Tech Stack

- **Frontend**: Next.js 16+ with App Router
- **UI Components**: ShadCN UI components (Radix UI primitives)
- **Icons**: Lucide React
- **Backend/Database**: Static data currently (Convex integration planned for future)
- **Styling**: Tailwind CSS 4+ with dark mode by default

## Development Commands

### Setup
```bash
npm install                    # Install dependencies
npm run dev                   # Start Next.js dev server (uses Turbopack)
```

### Common Tasks
```bash
npm run build                 # Build for production
npm run start                 # Start production server
npm run lint                  # Run ESLint (when configured)
```

### Adding New ShadCN Components
ShadCN components are manually added to `/components/ui`. Current installed components:
- Card, Badge, Avatar, Button, Dialog

To add more components, copy from the ShadCN documentation and place in `/components/ui`.

## Architecture

### Directory Structure

```
swift-toolbelt/
├── app/
│   ├── layout.tsx           # Root layout with Header/Footer
│   ├── page.tsx             # Home page with tool cards
│   └── globals.css          # Global styles with dark theme
├── components/
│   ├── ui/                  # ShadCN UI components
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── avatar.tsx
│   │   ├── button.tsx
│   │   └── dialog.tsx
│   ├── app-header.tsx       # Main navigation header
│   ├── app-footer.tsx       # Footer component
│   ├── tool-card.tsx        # Tool display card
│   └── tool-dialog.tsx      # Tool detail modal
├── lib/
│   ├── utils.ts             # cn() utility for className merging
│   └── tools.ts             # Tool data and types
└── public/                  # Static assets
```

### Current Implementation

The app currently uses static tool data defined in `/lib/tools.ts`. Each tool has:
- **id**: Unique identifier
- **title**: Tool name
- **description**: Short description for cards
- **longDescription**: Detailed description for modal
- **icon**: Emoji icon
- **category**: One of 5 categories
- **badges**: Tags like "Security", "Essential", etc.
- **status**: "coming-soon", "beta", or "available"
- **features**: Array of key features

Tools are organized into categories:
1. Certificates & Provisioning
2. App Store & TestFlight
3. Project Management
4. Automation & CI/CD
5. Development Tools

### ShadCN Component Patterns

- Components are installed directly into `/components/ui` (not from node_modules)
- Modify components directly as needed - they're your code once installed
- Use `cn()` utility from `/lib/utils` for conditional className merging
- Follow existing component patterns when creating new components

## Project-Specific Guidance

### Swift Developer Pain Points

This application focuses on tedious tasks Swift developers encounter outside of Xcode, such as:
- Managing certificates and provisioning profiles
- App Store Connect workflows
- TestFlight distribution management
- Screenshot generation and localization
- Build configuration management
- Dependency management (SPM, CocoaPods)

When adding features, consider:
- Automation potential for manual tasks
- Integration with Apple Developer APIs where applicable
- Clear documentation for workflows that require external tools

### Current Tools (All "Coming Soon" Status)

1. **Certificate Health Monitor** - Track certificate expiration dates
2. **Provisioning Profile Cleanup** - Remove duplicate/expired profiles
3. **TestFlight Distribution Automator** - Manage testers and builds
4. **App Store Connect Metadata Manager** - Bulk edit metadata
5. **Project Conflict Resolver** - Visual pbxproj diff tool
6. **SwiftPM Dependency Health Dashboard** - Visualize dependency tree
7. **Screenshot Automation Dashboard** - Fastlane snapshot integration
8. **Fastlane Configuration Generator** - Visual lane builder
9. **CI/CD Health Monitor** - Pipeline monitoring
10. **Build Configuration Auditor** - Compare build settings
11. **SVG to SwiftUI Converter** - Convert SVG to SwiftUI Shape code

### UI/UX Guidelines

- **Dark mode by default** - The app uses a dark theme inspired by claudeskills.info
- **Card-based layout** - Tools displayed in a 3-column responsive grid (1 col mobile, 2 tablet, 3 desktop)
- **Interactive dialogs** - Clicking a tool card opens a modal with detailed information
- **Consistent spacing** - Uses Tailwind's spacing scale with 6-unit gaps
- **Hover effects** - Cards lift slightly on hover with shadow transition
- **Emoji icons** - Each tool uses an emoji for visual identification

### Adding New Tools

To add a new tool, update `/lib/tools.ts`:

```typescript
{
  id: "tool-slug",
  title: "Tool Name",
  description: "Short description (2-3 sentences)",
  longDescription: "Detailed description for the modal",
  icon: "🎯",  // Choose relevant emoji
  category: "Category Name",  // Must match existing category
  badges: ["Badge1", "Badge2", "Badge3"],
  status: "coming-soon",  // or "beta" or "available"
  features: [
    "Feature 1",
    "Feature 2",
    // ...
  ]
}
```

### Implementing Tool Functionality

When a tool is ready to move from "coming-soon" to functional:
1. Create a new route in `/app/tools/[tool-id]` for the tool page
2. Update the tool's `status` to "available" in `/lib/tools.ts`
3. Modify `tool-dialog.tsx` to link to the tool page instead of showing "Coming Soon"
4. Implement the tool's functionality in its dedicated route

## Future Enhancements

- Integrate Convex for user accounts and saved preferences
- Add search and filtering for tools
- Implement actual tool functionality (currently all placeholder)
- Add analytics to track tool usage
- Create API integrations with Apple Developer Portal
