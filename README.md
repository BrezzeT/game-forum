# Game Forum Template

A modern, responsive forum template built with React, TypeScript, and Material-UI. This template is designed to be easily customizable for any gaming community.

## Features

- Modern and responsive design
- Dark theme optimized for gaming communities
- User authentication (login/register)
- Forum categories and topics
- User profiles
- Real-time updates
- Mobile-friendly interface

## Tech Stack

- React 18
- TypeScript
- Material-UI
- Redux Toolkit
- React Router
- Emotion (for styled components)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone [repository-url]
```

2. Install dependencies:
```bash
cd game-forum
npm install
```

3. Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:3000`

## Project Structure

```
src/
  ├── components/     # Reusable UI components
  ├── pages/         # Page components
  ├── store/         # Redux store and slices
  ├── types/         # TypeScript type definitions
  ├── utils/         # Utility functions
  └── assets/        # Static assets
```

## Customization

### Theme

The theme can be customized by modifying the theme configuration in `src/App.tsx`. The current theme uses a dark color scheme optimized for gaming communities.

### Categories

Forum categories can be modified in the `categories` array in `src/pages/Home.tsx`.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Material-UI for the component library
- React community for the amazing tools and libraries
