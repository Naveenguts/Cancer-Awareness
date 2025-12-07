# Quick Reference Guide

## 🚀 Getting Started (60 seconds)

```bash
# 1. Navigate to project
cd cancer-awareness

# 2. Install dependencies
npm install

# 3. Start development server
npm start

# 4. Open browser
http://localhost:3000
```

## 📍 Important Files & Locations

### Main Components (`src/components/`)
| File | Purpose |
|------|---------|
| `Navbar.js` | Navigation (3 tiers) |
| `Landing.js` | Hero section |
| `ContactForm.js` | Form component |
| `QuoteSection.js` | Quote carousel |
| `SocialFloat.js` | Social links |

### Route Pages (`src/pages/`)
| File | Route | Title |
|------|-------|-------|
| `Home.js` | `/` | Landing Page |
| `About.js` | `/about` | About Us |
| `CancerInfo.js` | `/cancer-info` | Cancer Info |
| `Screening.js` | `/screening` | Screening |
| `CancerCure.js` | `/cancer-cure` | Treatment |
| `Survivorship.js` | `/survivorship` | Survivorship |
| `Partner.js` | `/partner` | Partner |
| `WhatsNew.js` | `/whats-new` | News |
| `Gallery.js` | `/gallery` | Gallery |
| `Careers.js` | `/careers` | Careers |
| `Events.js` | `/events` | Events |
| `ContactUs.js` | `/contact` | Contact |
| `Donate.js` | `/donate` | Donate |

### Config Files
- `App.js` - Main app + routing
- `App.css` - Global styles
- `index.js` - React entry point
- `package.json` - Dependencies

### Documentation
- `README.md` - Full project docs
- `DEVELOPMENT.md` - Architecture guide
- `SUBMISSION_SUMMARY.md` - This summary

## 🎨 Colors & Styling

### Primary Colors
```javascript
Purple: "#6b2b7a"
Orange: "#e8852f"
Dark: "#1a1a1a" - "#333"
Light: "#fff"
```

### Common Spaces
- 8px, 12px, 16px, 24px, 32px, 48px

### Font Sizes
- H1: 36-72px
- H2: 24-32px
- H3: 16-20px
- Body: 13-16px

## 🔧 Common Commands

```bash
# Development
npm start           # Start dev server
npm test            # Run tests
npm run build       # Build for production

# Code quality
npm run eject       # Eject from CRA (⚠️ irreversible)

# Deployment
npm run serve       # Serve production build locally
```

## 📖 How to Add a New Page

1. Create file in `src/pages/NewPage.js`
2. Write component:
```javascript
export default function NewPage() {
  return (
    <main style={{ maxWidth: 1200, margin: "0 auto", padding: "36px 18px" }}>
      <h1 style={{ color: "#6b2b7a" }}>Page Title</h1>
      {/* Content here */}
    </main>
  );
}
```

3. Import in `App.js`:
```javascript
import NewPage from "./pages/NewPage";
```

4. Add route in `App.js`:
```javascript
<Route path="/new-page" element={<NewPage />} />
```

5. Add link in `Navbar.js`:
```javascript
<Link to="/new-page">Link Text</Link>
```

## 🎯 Component Patterns

### Form Component
```javascript
const [formData, setFormData] = useState({
  name: "",
  email: "",
  message: ""
});

const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData(prev => ({ ...prev, [name]: value }));
};

const handleSubmit = (e) => {
  e.preventDefault();
  // Validate and submit
};
```

### Styled Component
```javascript
const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  
  @media(max-width: 900px) {
    padding: 16px;
  }
`;
```

### Animated Component
```javascript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
  Content here
</motion.div>
```

## 🧪 Testing

```bash
# Run tests
npm test -- --watchAll=false

# Specific test file
npm test ContactForm

# With coverage
npm test -- --coverage
```

## 🐛 Debugging

### Browser DevTools
1. Open Chrome DevTools (F12)
2. Go to React tab (install React DevTools extension)
3. View component props and state
4. Check Console for errors

### Common Issues

**Port 3000 in use?**
```bash
npm start  # Will ask to use different port
# OR
# Kill process: npx kill-port 3000
```

**Modules not found?**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**ESLint errors?**
- Unused imports: Remove them
- Missing deps: Add to dependency array in useEffect
- Accessibility: Add proper ARIA labels

## 📊 File Size Goals

| Type | Current | Target |
|------|---------|--------|
| Main JS | 139 KB | < 200 KB |
| CSS | 263 B | < 50 KB |
| Total | ~500 KB | < 1 MB |

## 🚀 Deployment Checklist

- [ ] `npm run build` succeeds
- [ ] No console errors
- [ ] All pages load correctly
- [ ] Form submissions work
- [ ] Mobile responsive looks good
- [ ] Images load properly
- [ ] Links all work

## 📱 Responsive Testing

Test on:
- Chrome DevTools: Mobile View
- iPhone: Safari
- iPad: Safari
- Android: Chrome

## 🔗 Useful Resources

- React Docs: https://react.dev
- React Router: https://reactrouter.com
- Styled Components: https://styled-components.com
- Framer Motion: https://framer.com/motion

## 💾 Git Workflow

```bash
# Check status
git status

# Add changes
git add .

# Commit
git commit -m "Add new feature"

# Push
git push origin main
```

## 📞 Support

**Organization**: Indian Cancer Society
**Helpline**: 1800-22-1951
**Email**: info@indiancancersociety.org

---

**Happy Coding! 🎉**
