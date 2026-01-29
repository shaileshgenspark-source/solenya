# Solenya - Digital Consent Manager

Solenya is India's premier consent management platform built to help users manage their digital privacy rights under the Digital Personal Data Protection (DPDP) Act. The application provides a comprehensive suite of tools for managing consents, data requests, digital legacy, and grievance redressal.

## Features

### Dashboard
- Privacy score visualization
- Quick insights on data exposure, consent health, and security level
- Control center for accessing different modules
- Real-time security log

### Consent Management
- View and manage active consents
- Filter consents by status (granted, revoked, pending)
- Detailed consent information including purposes and data types
- Revoke consents with a single click

### Emergency Kill Switch
- Global revocation of all active consents
- Visual progress indicator during execution
- Confirmation dialog to prevent accidental activation
- Targeted fiduciary list

### Digital Legacy
- Nominate trusted individuals as privacy guardians
- Define access permissions and activation triggers
- Manage existing nominations
- Support for all 22 constitutional languages

### Data Requests
- Request access to your personal data
- Track data artifact requests
- Multiple export formats (JSON, CSV, PDF)
- Monitor processing status

### Grievance Management
- File complaints against fiduciaries
- Track complaint resolution progress
- 90-day resolution protocol compliance
- Escalation mechanisms

### Settings
- Profile management
- Language preferences (supporting all 22 constitutional languages)
- System protocols configuration
- Account security options

## Technology Stack

- **Framework**: Next.js 16.1.6 (App Router)
- **Runtime**: React 19.2.4
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Mobile**: Capacitor for native mobile capabilities
- **UI Components**: Custom-built premium design system

## Architecture

The application follows the Next.js App Router pattern with:

- Server Components for metadata and routing
- Client Components for interactive UI elements
- Component separation to comply with Next.js requirements
- Modular file structure organized by feature domains

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── api/             # API routes
│   ├── consents/        # Consent management
│   ├── dashboard/       # Main dashboard
│   ├── data-requests/   # Data access requests
│   ├── digital-legacy/  # Digital inheritance
│   ├── grievances/      # Complaint management
│   ├── kill-switch/     # Emergency controls
│   ├── settings/        # User settings
│   └── layout.tsx       # Root layout
├── components/          # Reusable UI components
├── data/               # Mock data and data utilities
├── lib/                # Utility functions
├── locales/            # Localization files
├── services/           # Business logic services
├── styles/             # Global styles and CSS
└── types/              # TypeScript type definitions
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd solenya-app
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run linter

### Design System

The application uses a custom premium design system with:

- Glassmorphism effects
- Neon gradients and glowing elements
- Smooth animations and transitions
- Responsive layout for all device sizes
- Accessibility considerations

## Mobile Support

The application is built with Capacitor for native mobile capabilities:

- Android support
- Native haptic feedback
- Status bar integration
- Safe area handling

## Compliance

This application is designed to help users exercise their rights under the DPDP Act:

- Right to consent management (Section 6)
- Right to data access (Section 11)
- Right to erasure (Section 12)
- Right to grievance redressal (Section 13)
- Right to nomination (Section 14)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built for the Indian digital privacy ecosystem
- Designed to support the DPDP Act compliance
- Inspired by user-centric privacy controls