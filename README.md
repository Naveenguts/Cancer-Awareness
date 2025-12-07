# Indian Cancer Society - Cancer Awareness Website

A professional, responsive React-based web application for cancer awareness, education, and patient support. Built for the Indian Cancer Society to provide comprehensive information about cancer prevention, screening, treatment, and survivorship.

## 🎯 Project Overview

This website serves as a comprehensive platform for:
- **Cancer Awareness**: Educational content about cancer types and risk factors
- **Screening Programs**: Information about various cancer screening programs
- **Treatment Options**: Details on modern cancer treatment modalities
- **Survivorship Support**: Resources for cancer survivors and rehabilitation
- **Community Engagement**: Events, news, and donation programs
- **Patient Support**: Helpline, counseling, and resources

## 🏗️ Architecture

### Tech Stack
- **Frontend Framework**: React 19.2.1
- **Routing**: React Router v6
- **Styling**: Styled Components
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Testing**: Jest + React Testing Library
- **Build Tool**: Create React App (react-scripts 5.0.1)

### Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.js       # Navigation with three-tier structure
│   ├── Landing.js      # Hero section with call-to-action
│   ├── ContactForm.js  # Reusable contact form with validation
│   ├── QuoteSection.js # Inspirational quotes carousel
│   └── SocialFloat.js  # Floating social media links
├── pages/              # Route-specific page components
│   ├── Home.js         # Landing page
│   ├── About.js        # Organization information
│   ├── CancerInfo.js   # Cancer types and information
│   ├── Screening.js    # Cancer screening programs
│   ├── CancerCure.js   # Treatment options
│   ├── Survivorship.js # Survivor support programs
│   ├── Partner.js      # Partnership opportunities
│   ├── WhatsNew.js     # News and updates
│   ├── Gallery.js      # Photo gallery
│   ├── Careers.js      # Career opportunities
│   ├── Events.js       # Upcoming events
│   ├── ContactUs.js    # Contact information
│   └── Donate.js       # Donation page
├── App.js              # Main app component with routing
├── App.css             # Global styles
└── index.js            # React entry point
```

## 🎨 Design System

### Color Palette
- **Primary**: `#6b2b7a` (Purple) - Main brand color
- **Secondary**: `#e8852f` (Orange) - Accent color
- **Dark**: `#1a1a1a` - Backgrounds
- **Light**: `#fff` - Content backgrounds

### Typography
- **Headlines**: Bold, 24-72px
- **Body**: Regular/Medium, 13-16px
- **Letter Spacing**: 0.3-0.5px for professional look

### Component Patterns
- Rounded corners: 6-12px
- Shadows: `0 2px 8px rgba(0,0,0,0.08)` to `0 8px 24px rgba(0,0,0,0.12)`
- Hover Effects: Color transitions, scale transforms, shadow depth

## 🚀 Getting Started

### Prerequisites
- Node.js 14+ 
- npm 6+

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd cancer-awareness

# Install dependencies
npm install
```

### Running the Application

```bash
# Start development server
npm start
# Opens http://localhost:3000 in your browser

# Build for production
npm build

# Run tests
npm test
```

## 📱 Features

### Multi-Page Navigation
- **Three-tier Navbar**:
  - Top Bar: Helpline number (1800-22-1951)
  - Utility Nav: Quick links to main sections
  - Main Nav: Primary program categories
- **React Router Integration**: Smooth client-side navigation
- **Active Route Indication**: Visual feedback for current page

### Content Pages (13 Total)
1. **Home**: Landing page with hero section and mission statement
2. **About Us**: Organization mission, vision, values, and contact
3. **Cancer Info**: Cancer types, risk factors, prevention
4. **Screening**: Cancer screening programs and guidelines
5. **Cancer Cure**: Treatment modalities and oncologist teams
6. **Survivorship**: Support programs for cancer survivors
7. **Partner**: Partnership and collaboration opportunities
8. **What's New**: News and updates
9. **Gallery**: Professional image gallery with descriptions
10. **Careers**: Job opportunities at ICS
11. **Events**: Upcoming cancer awareness events
12. **Contact Us**: Contact information and inquiry form
13. **Donate**: Multiple donation options with impact details

### Professional Components
- **Contact Form**: Full validation, error handling, success messaging
- **Image Gallery**: Responsive grid with hover effects
- **Social Float**: Fixed vertical social media links
- **Quote Section**: Dynamic quote carousel with refresh
- **Responsive Footer**: Multi-column layout with organized links

## 🔧 Key Features

### Code Quality
- ✅ Clean, readable component structure
- ✅ Reusable styled components
- ✅ Proper error handling in forms
- ✅ Input validation on forms
- ✅ Consistent naming conventions
- ✅ Comprehensive comments in components

### Performance
- ✅ Lazy loading images
- ✅ Optimized animations with Framer Motion
- ✅ React.StrictMode for development checks
- ✅ Production-ready build optimization

### Accessibility
- ✅ Semantic HTML structure
- ✅ ARIA labels and roles
- ✅ Keyboard navigation support
- ✅ Color contrast compliance
- ✅ Screen reader friendly

### Mobile Responsiveness
- ✅ Flexbox and Grid layouts
- ✅ Mobile-first design approach
- ✅ Touch-friendly button sizes
- ✅ Adaptive navigation on small screens

## 📋 Page Routes

| Route | Component | Purpose |
|-------|-----------|---------|
| `/` | Home | Landing page |
| `/about` | About | Organization info |
| `/cancer-info` | CancerInfo | Cancer types & prevention |
| `/screening` | Screening | Screening programs |
| `/cancer-cure` | CancerCure | Treatment options |
| `/survivorship` | Survivorship | Survivor support |
| `/partner` | Partner | Partnership opportunities |
| `/whats-new` | WhatsNew | News updates |
| `/gallery` | Gallery | Photo gallery |
| `/careers` | Careers | Job listings |
| `/events` | Events | Event calendar |
| `/contact` | ContactUs | Contact & inquiry form |
| `/donate` | Donate | Donation programs |

## 🔐 Form Handling

The contact form includes:
- **Real-time Validation**: Email format, required fields
- **Error States**: Clear error messages
- **Success Feedback**: Confirmation after submission
- **Loading States**: Disabled button during submission
- **Clean UX**: Smooth animations and transitions

Example form data collected:
```javascript
{
  name: string,
  email: string (validated),
  phone: string (optional),
  message: string
}
```

## 🎬 Animations

- **Page Transitions**: Fade and slide effects
- **Hover States**: Color changes, elevation, scale transforms
- **Form Feedback**: Smooth error/success message animations
- **Quote Carousel**: Smooth opacity transitions
- **Button Effects**: Lift on hover, press on click

All animations use Framer Motion for smooth 60fps performance.

## 🧪 Testing

```bash
# Run all tests
npm test -- --watchAll=false

# Run specific test file
npm test ContactForm

# Generate coverage report
npm test -- --coverage
```

## 📦 Deployment

```bash
# Build production bundle
npm run build

# Output in: build/ directory
# Ready for deployment to: Vercel, Netlify, AWS, etc.
```

## 🤝 Contributing Guidelines

1. Follow the existing code structure
2. Use styled-components for all styles
3. Add comments for complex logic
4. Test components before committing
5. Maintain responsive design
6. Use consistent naming conventions

## 📞 Support

**Organization**: Indian Cancer Society
**Helpline**: 1800-22-1951
**Email**: info@indiancancersociety.org
**Website**: indiancancersociety.org

## 📄 License

This project is proprietary to the Indian Cancer Society.

---

**Built with ❤️ for Cancer Awareness and Patient Support**

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
