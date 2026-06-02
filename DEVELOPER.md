# 👨‍💻 Developer Documentation

## Project Architecture

### Component Structure

```
App.jsx (Main Router)
├── Home.jsx (Landing Page)
├── VocabularyLesson.jsx (Vocabulary Learning)
│   └── VocabularyCard.jsx (Flip Card Component)
├── QuizGame.jsx (Quiz Interface)
└── PracticalActivity.jsx (Conversation Practice)
```

### Data Flow

```
vocabularyData.js (Central Data Store)
├── vocabularyData (Object with majors)
│   ├── perhotelan: [...]
│   ├── tataBusana: [...]
│   ├── tataBoga: [...]
│   ├── kecantikan: [...]
│   └── pariwisata: [...]
└── majors (Array of major objects)
```

## Component Details

### Home.jsx
- **Purpose**: Landing page dengan overview fitur
- **Props**: `onNavigate` (function untuk navigate ke halaman lain)
- **State**: None
- **Features**: 
  - Hero section
  - Feature cards
  - Major selection display
  - CTA buttons

### VocabularyLesson.jsx
- **Purpose**: Main vocabulary learning interface
- **State**:
  - `selectedMajor`: Jurusan yang dipilih
  - `currentIndex`: Index vocabulary saat ini
  - `isFlipped`: Status flip card
  - `learned`: Array ID vocabulary yang sudah dipelajari
- **Features**:
  - Major selection
  - Progress tracking
  - Flip card animation
  - Navigation between words
  - Mark as learned

### VocabularyCard.jsx
- **Purpose**: Reusable flip card component
- **Props**:
  - `word`: Object vocabulary
  - `isFlipped`: Boolean untuk status flip
  - `onFlip`: Callback function untuk flip
  - `isLearned`: Boolean untuk status learned
- **Features**:
  - 3D flip animation
  - Front side: Word, pronunciation, image
  - Back side: Meaning, example sentence
  - Learned badge

### QuizGame.jsx
- **Purpose**: Quiz interface dengan multiple choice
- **State**:
  - `selectedMajor`: Jurusan yang dipilih
  - `currentQuestionIndex`: Index pertanyaan
  - `score`: Skor pemain
  - `answered`: Status jawaban
  - `selectedAnswer`: Jawaban yang dipilih
  - `gameStarted`: Status game
- **Features**:
  - Major selection
  - Random answer options
  - Instant feedback
  - Score tracking
  - Progress bar

### PracticalActivity.jsx
- **Purpose**: Conversation practice dengan skenario
- **State**:
  - `selectedMajor`: Jurusan yang dipilih
  - `currentActivityIndex`: Index aktivitas
  - `userAnswer`: Jawaban user
  - `feedback`: Feedback untuk jawaban
  - `showFeedback`: Status feedback
- **Features**:
  - Real-world scenarios
  - Text input untuk jawaban
  - Hint system
  - Feedback validation
  - Activity progression

## Styling System

### Tailwind CSS Configuration
- Custom colors di `tailwind.config.js`
- Global styles di `src/styles/index.css`
- Component-level classes di JSX files

### Color Scheme
- **Primary**: Blue (#3B82F6)
- **Secondary**: Green (#10B981)
- **Accent**: Orange (#F59E0B)
- **Dark**: Gray (#1F2937)

### Major Colors
- Perhotelan: Blue
- Tata Busana: Pink
- Tata Boga: Orange
- Kecantikan: Purple
- Pariwisata: Green

## Data Structure

### Vocabulary Object
```javascript
{
  id: number,
  word: string,
  pronunciation: string,
  image: string (emoji),
  meaning: string,
  indonesian: string,
  exampleSentence: string,
  exampleTranslation: string,
  category: string
}
```

### Major Object
```javascript
{
  id: string,
  name: string,
  icon: string (emoji),
  color: string (Tailwind class)
}
```

### Activity Object
```javascript
{
  id: number,
  scenario: string,
  correctAnswers: string[],
  hint: string
}
```

## State Management

### Local State (React Hooks)
- Menggunakan `useState` untuk semua state management
- Tidak menggunakan Context API atau Redux (untuk simplicity)
- State di-reset ketika user berganti halaman

### Props Drilling
- Minimal props drilling
- Navigation function di-pass dari App ke Home
- Data di-import langsung dari `vocabularyData.js`

## Performance Optimization

### Current Optimizations
- Emoji untuk images (no image loading)
- Minimal re-renders dengan proper state management
- CSS-in-JS dengan Tailwind (no extra CSS files)
- Vite untuk fast development

### Potential Improvements
- Lazy loading components dengan React.lazy()
- Memoization dengan React.memo()
- Code splitting untuk production build
- Service Worker untuk offline support

## Browser Compatibility

### Supported Browsers
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Features Used
- CSS Grid & Flexbox
- CSS Transforms (3D)
- ES6+ JavaScript
- React 18 features

## Development Workflow

### Adding New Feature

1. **Create Component**
   ```bash
   touch src/components/NewFeature.jsx
   ```

2. **Import in App.jsx**
   ```javascript
   import NewFeature from './components/NewFeature'
   ```

3. **Add Route/Navigation**
   ```javascript
   case 'newFeature':
     return <NewFeature />
   ```

4. **Style with Tailwind**
   ```jsx
   <div className="bg-blue-500 text-white p-4">
   ```

### Adding New Vocabulary

1. Edit `src/data/vocabularyData.js`
2. Add object ke array major yang sesuai
3. Increment `id` untuk unique identifier

### Modifying Styles

1. Edit `tailwind.config.js` untuk global changes
2. Edit `src/styles/index.css` untuk custom CSS
3. Use Tailwind classes di JSX untuk component styles

## Testing

### Manual Testing Checklist
- [ ] Vocabulary cards flip correctly
- [ ] Quiz answers validate properly
- [ ] Practice activities show feedback
- [ ] Navigation works between pages
- [ ] Mobile responsive on all screen sizes
- [ ] All majors have content
- [ ] Progress tracking works

### Browser Testing
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Mobile browsers

## Deployment

### Build Process
```bash
npm run build
```

### Output
- `dist/` folder dengan production build
- Optimized HTML, CSS, JS
- Ready untuk deployment

### Deployment Options
- Vercel (recommended)
- Netlify
- GitHub Pages
- Traditional hosting

## Troubleshooting Guide

### Common Issues

**Issue**: Styles tidak muncul
- **Solution**: Pastikan `src/styles/index.css` di-import di `main.jsx`

**Issue**: Component tidak render
- **Solution**: Cek import path dan pastikan component di-export

**Issue**: State tidak update
- **Solution**: Pastikan menggunakan setter function dari `useState`

**Issue**: Navigation tidak bekerja
- **Solution**: Cek `currentPage` state dan case di switch statement

## Code Style Guidelines

### Naming Conventions
- Components: PascalCase (e.g., `VocabularyLesson`)
- Functions: camelCase (e.g., `handleNext`)
- Constants: UPPER_SNAKE_CASE (e.g., `MAX_ITEMS`)
- CSS Classes: kebab-case (e.g., `card-hover`)

### File Organization
- One component per file
- Related components in same folder
- Data files in `data/` folder
- Styles in `styles/` folder

### Code Quality
- Use meaningful variable names
- Add comments for complex logic
- Keep functions small and focused
- Avoid deeply nested JSX

## Future Enhancements

### Planned Features
- [ ] Audio pronunciation playback
- [ ] User authentication
- [ ] Progress persistence (localStorage/database)
- [ ] Leaderboard
- [ ] More vocabulary content
- [ ] Offline mode
- [ ] Mobile app version
- [ ] Teacher dashboard

### Technical Improvements
- [ ] TypeScript migration
- [ ] Unit tests with Jest
- [ ] E2E tests with Cypress
- [ ] Performance monitoring
- [ ] Error boundary implementation
- [ ] Accessibility audit

---

**Last Updated**: May 2024
**Version**: 1.0.0
