# Design Guidelines for annabanAI

## Design Approach
**System Selected:** Modern AI Platform Design (inspired by ChatGPT, Claude, and Perplexity)
**Rationale:** AI interface requiring clean, conversation-focused design with emphasis on clarity, trust-building, and intelligent interaction patterns.

## Core Design Principles
- **Clarity First:** Every element should enhance understanding, not distract
- **Intelligent Feedback:** Visual cues that indicate AI processing and responses
- **Trust Through Design:** Professional, polished interface that builds confidence
- **Conversational Flow:** Design that supports natural interaction patterns

## Color Palette

**Dark Mode (Primary)**
- Background: 217 20% 12%
- Surface: 217 18% 16%
- Surface Elevated: 217 16% 20%
- Primary: 210 100% 60% (AI Blue)
- Primary Muted: 210 80% 50%
- Accent: 165 100% 45% (Teal for active states)
- Text Primary: 0 0% 98%
- Text Secondary: 217 15% 70%
- Border: 217 15% 28%
- Success: 142 70% 50%
- Warning: 38 92% 50%
- Error: 0 72% 51%

**Light Mode**
- Background: 0 0% 100%
- Surface: 210 20% 98%
- Surface Elevated: 210 15% 96%
- Primary: 210 100% 50%
- Text Primary: 217 25% 15%
- Text Secondary: 217 15% 45%
- Border: 217 15% 88%

## Typography
**Font Stack:**
- Primary: Inter (via CDN) for UI elements
- Monospace: JetBrains Mono for code blocks and technical content
- Headers: Inter, weights 600-700
- Body: Inter, weight 400
- Code: JetBrains Mono, weight 400-500

**Scale:**
- Hero: text-5xl to text-6xl (48-60px)
- H1: text-4xl (36px)
- H2: text-3xl (30px)
- H3: text-2xl (24px)
- Body: text-base (16px)
- Small: text-sm (14px)
- Micro: text-xs (12px)

## Layout System
**Spacing Units:** Tailwind scale with primary units of 2, 4, 6, 8, 12, 16, 24
- Micro spacing: p-2, m-2 (8px)
- Standard spacing: p-4, m-4 (16px)
- Section spacing: p-6, m-6 (24px)
- Large spacing: p-8, m-8 (32px)
- XL spacing: p-12, m-12 (48px)

**Container Widths:**
- Chat Interface: max-w-4xl (896px)
- Content Sections: max-w-6xl (1152px)
- Full Dashboard: max-w-7xl (1280px)

**Grid System:**
- Main Layout: Two-column with collapsible sidebar (16rem/1fr)
- Response Cards: Single column centered layout
- Feature Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3

## Component Library

**Navigation**
- Collapsible sidebar with conversation history
- Top header with user profile and settings
- Floating action button for new conversation
- Breadcrumb navigation for multi-step workflows

**Chat Interface**
- Message bubbles with rounded-2xl borders
- User messages: right-aligned with primary color
- AI responses: left-aligned with surface elevated background
- Typing indicators with animated dots
- Message timestamps in text-secondary
- Code blocks with syntax highlighting and copy button

**Input Controls**
- Primary textarea with auto-resize (min-h-24, max-h-48)
- Send button with loading state animation
- Voice input toggle button
- File attachment interface with drag-drop
- Suggestion chips below input area

**Cards & Panels**
- Response cards: rounded-xl with subtle border
- Feature cards: p-6 with hover lift effect (translate-y-1)
- Model selector cards: radio-style selection with visual feedback
- Settings panels: grouped sections with dividers

**Buttons**
- Primary: Solid with primary color, hover state with brightness-110
- Secondary: Outline with border-2, no background
- Ghost: Text only with hover background
- Icon buttons: p-2 with rounded-lg hover state
- Sizes: h-10 (default), h-12 (large), h-8 (small)

**Data Display**
- Statistics cards with large numbers (text-4xl) and labels
- Usage meters with progress bars
- Model capability comparison tables
- Token usage visualization with charts

**Feedback Elements**
- Toast notifications: bottom-right positioning
- Loading skeletons for AI responses
- Error states with retry button
- Success confirmations with checkmark animation

## Interactions & Animations
**Micro-interactions (minimal usage):**
- Message send: fade-in-up animation (200ms)
- AI typing: pulse animation on indicator
- Button hover: scale-105 transform (150ms)
- Sidebar toggle: slide transition (300ms)

**States:**
- Loading: Shimmer effect on skeleton screens
- Processing: Animated gradient on AI response area
- Error: Red border pulse on failed inputs
- Success: Green checkmark fade-in

## Accessibility
- Consistent dark mode across all inputs and text areas
- WCAG AAA contrast ratios for all text
- Keyboard navigation for all interactive elements
- Screen reader labels on icon-only buttons
- Focus indicators with 2px outline in accent color
- Skip to main content link

## Images
**Hero Section:** 
Large hero image showing an abstract AI visualization or network diagram (1920x800px), with gradient overlay (from primary/20 to transparent) for text legibility. Position: top of landing page.

**Feature Illustrations:**
Three supporting images (600x400px each) showing:
1. Conversation interface mockup
2. Multi-model AI interaction
3. Integration ecosystem diagram
Position: Feature section grid below hero

**Background Elements:**
Subtle animated gradient mesh (css-doodle or similar) in the background of the main chat interface for visual interest without distraction.

## Key UI Patterns
- **Conversation-First Layout:** Center the chat, minimize chrome
- **Contextual Sidebar:** Collapsible history with search and filtering
- **Progressive Disclosure:** Show advanced options only when needed
- **Streaming Responses:** Token-by-token display with smooth animations
- **Multi-Model Selector:** Clear visual differentiation between AI models
- **Prompt Templates:** Quick-access cards for common use cases
- **Export Options:** Download conversations as MD, PDF, or JSON