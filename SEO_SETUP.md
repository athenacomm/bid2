# SEO Configuration Documentation

## Overview

This project has been configured with dynamic SEO that pulls data from Supabase and provides fallback values for proper search engine indexing.

## Architecture

### 1. **Dynamic SEO from Supabase**
- **Table**: `biddable`
- **SEO Fields**:
  - `"SEO:Title"` - Dynamic page titles
  - `"SEO:Description"` - Dynamic meta descriptions
  - `"SEO:Slug"` - URL slugs for matching

### 2. **Fallback System**
- **Default values** for pages without Supabase data
- **Site-wide defaults** for consistent branding
- **Error handling** to prevent broken SEO

## Implementation

### Components

#### 1. **SEO Component** (`src/components/SEO.tsx`)
```tsx
// Renders all SEO meta tags
<title>{seoTitle}</title>
<meta name="description" content={seoDescription} />
<meta property="og:title" content={seoTitle} />
<meta property="og:description" content={seoDescription} />
```

#### 2. **useSEO Hook** (`src/hooks/useSEO.ts`)
```tsx
// Fetches SEO data from Supabase
const { data } = await supabase
  .from('biddable')
  .select('"SEO:Title", "SEO:Description", "SEO:Slug"')
  .eq('"SEO:Slug"', currentSlug)
  .single();
```

#### 3. **HelmetProvider** (`src/main.tsx`)
```tsx
// Wraps the app for proper SEO rendering
<HelmetProvider>
  <ClerkProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </ClerkProvider>
</HelmetProvider>
```

## Usage

### Basic Usage
```tsx
import { useSEO, defaultSEOConfigs } from '@/hooks/useSEO';
import SEO from '@/components/SEO';

const MyPage = () => {
  const seoConfig = useSEO(defaultSEOConfigs.home);
  
  return (
    <div>
      <SEO {...seoConfig} />
      {/* Page content */}
    </div>
  );
};
```

### Dynamic SEO from Supabase
```tsx
// The hook automatically fetches SEO data based on the current URL
// For example: /frameworks/some-framework-slug
// Will look for a record in Supabase with "SEO:Slug" = "some-framework-slug"
```

## SEO Tags Rendered

### Basic Meta Tags
```html
<title>Dynamic Title | Biddable</title>
<meta name="description" content="Dynamic description from Supabase" />
<meta name="keywords" content="relevant, keywords" />
<meta name="author" content="Biddable" />
```

### Open Graph Tags
```html
<meta property="og:type" content="website" />
<meta property="og:url" content="https://biddable.com/current-page" />
<meta property="og:title" content="Dynamic Title" />
<meta property="og:description" content="Dynamic description" />
<meta property="og:image" content="https://biddable.com/favicon.png" />
```

### Twitter Cards
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:site" content="@biddable" />
<meta name="twitter:title" content="Dynamic Title" />
<meta name="twitter:description" content="Dynamic description" />
```

### Structured Data (JSON-LD)
```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Dynamic Title",
  "description": "Dynamic description",
  "url": "https://biddable.com/current-page",
  "publisher": {
    "@type": "Organization",
    "name": "Biddable"
  }
}
```

## Database Schema

### Supabase Table: `biddable`
```sql
-- SEO fields for dynamic content
"SEO:Title" TEXT,        -- Page title
"SEO:Description" TEXT,   -- Meta description
"SEO:Slug" TEXT,         -- URL slug for matching
"SEO:Index" TEXT,        -- Additional SEO data
```

## Fallback Values

### Default SEO Configurations
```tsx
export const defaultSEOConfigs = {
  home: {
    title: 'Biddable - Public Sector Tender Frameworks Directory',
    description: 'Discover and access public sector tender frameworks...',
    keywords: 'public sector, tender frameworks, government procurement...',
  },
  // ... other page types
};
```

### Error Handling
- **No Supabase data**: Uses fallback values
- **Network errors**: Uses fallback values
- **Invalid slugs**: Uses fallback values

## Server-Side Rendering

### Current Implementation
- **Client-side rendering** with proper SEO tags
- **HelmetProvider** for dynamic meta tag management
- **Loading states** to prevent flash of incorrect content

### Future SSR Considerations
For true server-side rendering, consider:
1. **Next.js migration** for built-in SSR
2. **Express server** with React SSR
3. **Static generation** for better performance

## Performance Optimizations

### 1. **Caching**
```tsx
// SEO data is cached in component state
const [supabaseSEO, setSupabaseSEO] = useState<SupabaseSEOData>({});
```

### 2. **Loading States**
```tsx
// Prevents flash of incorrect content
if (isLoading) {
  return null;
}
```

### 3. **Error Boundaries**
```tsx
// Graceful fallback on errors
catch (error) {
  console.error('Error fetching SEO data:', error);
  setSupabaseSEO({});
}
```

## Testing

### Manual Testing
1. **Check page source** for proper meta tags
2. **Use browser dev tools** to inspect `<head>` section
3. **Test with different URLs** to verify dynamic content
4. **Verify fallback values** when no Supabase data exists

### SEO Tools
- **Google Search Console** for indexing verification
- **Lighthouse** for SEO score
- **Meta Tag Checker** for validation

## Maintenance

### Adding New Pages
1. **Add to defaultSEOConfigs** in `useSEO.ts`
2. **Use the hook** in your page component
3. **Add Supabase data** if dynamic content is needed

### Updating SEO Data
1. **Update Supabase** for dynamic content
2. **Update defaultSEOConfigs** for fallback values
3. **Test changes** with SEO tools

## Troubleshooting

### Common Issues

#### 1. **SEO tags not rendering**
- Check if `HelmetProvider` is properly configured
- Verify `react-helmet-async` is installed
- Check browser console for errors

#### 2. **Dynamic content not loading**
- Verify Supabase connection
- Check network tab for API calls
- Ensure slug matching is correct

#### 3. **Fallback values not working**
- Check `defaultSEOConfigs` configuration
- Verify error handling in `useSEO` hook
- Test with invalid URLs

### Debug Mode
```tsx
// Add to useSEO hook for debugging
console.log('SEO Config:', seoConfig);
console.log('Supabase Data:', supabaseSEO);
console.log('Loading State:', isLoading);
```

## Best Practices

### 1. **Content Guidelines**
- **Titles**: 50-60 characters
- **Descriptions**: 150-160 characters
- **Keywords**: Relevant and specific

### 2. **Performance**
- **Minimize API calls** with proper caching
- **Use loading states** to prevent content flash
- **Optimize bundle size** with code splitting

### 3. **Accessibility**
- **Semantic HTML** for screen readers
- **Proper heading hierarchy**
- **Alt text for images**

## Future Enhancements

### 1. **Advanced SEO Features**
- **Sitemap generation**
- **RSS feeds**
- **Advanced structured data**

### 2. **Analytics Integration**
- **Google Analytics 4**
- **Search console integration**
- **Custom event tracking**

### 3. **Performance Monitoring**
- **Core Web Vitals**
- **SEO score tracking**
- **Page speed optimization** 