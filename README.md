# RFP Responder AI

**TechSolutions India — Cloud-First IT Transformation**

RFP Responder AI is a B2B SaaS tool that helps mid-size IT services and consulting firms (50–500 employees) respond to RFPs (Requests for Proposal) faster and more consistently. The platform extracts questions from RFP documents, matches them to a knowledge base, drafts answers using AI, and compiles a final proposal document.

## Product Overview

This MVP demonstrates a fully functional frontend application that simulates the complete RFP response workflow. All AI functionality is simulated with hardcoded data, making it perfect for demonstrations and testing without requiring backend infrastructure.

## Three Screens

### 1. Upload Screen
- **Purpose**: Initial document upload or sample RFP selection
- **Features**:
  - Drag-and-drop file upload zone
  - Support for PDF, DOCX, and TXT files
  - Sample RFP toggle for quick testing
  - Key statistics display (12,400+ proposals, 78% time saved, +18pp win rate)
- **Navigation**: Proceeds to Questions Screen after file selection or sample activation

### 2. Questions Screen
- **Purpose**: Question extraction, AI answer drafting, and review
- **Features**:
  - Sidebar with filtered question list (all/matched/partial/gap)
  - Knowledge base match confidence indicators
  - Individual question answer drafting
  - "Draft All" functionality for bulk processing
  - Editable answer textarea with auto-save
  - Progress tracking (drafted/total questions)
- **Navigation**: Proceeds to Proposal Screen when answers are ready

### 3. Proposal Screen
- **Purpose**: Final proposal document generation and review
- **Features**:
  - Professional document layout with company branding
  - Executive summary generation
  - Section-by-section proposal preview
  - Completeness tracking
  - Copy to clipboard functionality
  - Incomplete section indicators
- **Navigation**: Can return to Questions Screen to edit answers

## Design System

The application uses a dark, terminal/enterprise aesthetic with:

- **Colors**: Dark backgrounds (#0a0d14, #111827, #161d2e) with cyan accent (#00e5ff)
- **Typography**: IBM Plex Mono for headings/UI, IBM Plex Sans for body text
- **Animations**: Fade-up transitions on screen changes, spin animations for loading states
- **Components**: Reusable Tag, ProgressBar, and Spinner components

## How to Run

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Open in browser**:
   Navigate to the URL shown in the terminal (typically `http://localhost:5173`)

4. **Build for production**:
   ```bash
   npm run build
   ```

## Technology Stack

- **React 18** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** for utility styling
- **No backend dependencies** — all data is hardcoded

## Project Structure

```
src/
  App.tsx              # Main app shell with navigation
  main.tsx             # React entry point
  screens/             # Three main screens
    UploadScreen.tsx
    QuestionsScreen.tsx
    ProposalScreen.tsx
  components/          # Shared UI components
    Tag.tsx
    ProgressBar.tsx
    Spinner.tsx
  data/                # Hardcoded data
    questions.ts       # Sample RFP questions
    answers.ts         # Pre-drafted answers and executive summary
  styles/              # Design system
    theme.ts           # Color and font tokens
    animations.css     # Keyframe animations
  index.css            # Global styles
```

## Features

- ✅ Fully functional three-screen workflow
- ✅ File upload simulation with drag-and-drop
- ✅ Question filtering and status tracking
- ✅ Simulated AI answer drafting with loading states
- ✅ Editable answer textareas
- ✅ Professional proposal document generation
- ✅ Executive summary generation
- ✅ Copy to clipboard functionality
- ✅ Progress tracking throughout the workflow
- ✅ Responsive design with dark theme
- ✅ Smooth animations and transitions

## Notes

- All AI functionality is simulated with `setTimeout` delays
- Answers are pre-drafted and stored in `src/data/answers.ts`
- No actual file parsing occurs — the upload is for UI demonstration only
- The sample RFP uses hardcoded questions from `src/data/questions.ts`

