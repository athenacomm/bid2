import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

console.log('🔄 Generating sitemap...');

try {
  // Run the TypeScript sitemap generator
  const result = execSync('npx tsx src/lib/generate-sitemap.ts', { 
    encoding: 'utf8',
    stdio: 'pipe'
  });

  // Extract the XML from the output
  const xmlMatch = result.match(/📄 Sitemap XML:\n([\s\S]*)/);
  if (xmlMatch && xmlMatch[1]) {
    const xml = xmlMatch[1].trim();
    
    // Save to sitemap.xml
    fs.writeFileSync('sitemap.xml', xml);
    
    // Also save to public/sitemap.xml for web access
    const publicDir = 'public';
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir, { recursive: true });
    }
    fs.writeFileSync('public/sitemap.xml', xml);
    
    console.log('✅ Sitemap generated and saved to:');
    console.log('   - sitemap.xml');
    console.log('   - public/sitemap.xml');
    
    // Count URLs
    const urlCount = xml.split('<url>').length - 1;
    console.log(`📊 Total URLs in sitemap: ${urlCount}`);
    
  } else {
    console.error('❌ Could not extract XML from output');
    console.log('Raw output:', result);
  }
  
} catch (error) {
  console.error('❌ Error generating sitemap:', error.message);
  process.exit(1);
} 