const fs = require('fs');
const path = require('path');

const PORTFOLIO_DIR = path.join(__dirname, 'Yss potfolio');
const OUTPUT_FILE = path.join(__dirname, 'portfolio-data.json');

const DISPLAY_NAMES = {
  'Ai Image generation': 'AI Image Generation',
  'fashion shoots': 'Fashion Shoots',
  'graphic designs': 'Graphic Designs',
  'lifestyle shoots': 'Lifestyle Shoots',
  'product photography': 'Product Photography',
  'Video editing': 'Video Editing',
  'hospitality shoots': 'Hospitality Shoots'
};

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg', '.bmp']);
const VIDEO_EXTENSIONS = new Set(['.mp4', '.mov', '.webm', '.m4v']);

function getMediaType(ext) {
  ext = ext.toLowerCase();
  if (IMAGE_EXTENSIONS.has(ext)) return 'image';
  if (VIDEO_EXTENSIONS.has(ext)) return 'video';
  return null;
}

function formatCategory(folderName) {
  if (DISPLAY_NAMES[folderName]) return DISPLAY_NAMES[folderName];
  return folderName
    .split(/[-_\s]+/)
    .map(word => {
      const lower = word.toLowerCase();
      if (lower === 'ai') return 'AI';
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

function formatTitle(filename) {
  let name = filename.substring(0, filename.lastIndexOf('.')) || filename;
  
  // Clean up uuid/hash strings (36 chars like xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx)
  name = name.replace(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/gi, '');
  
  // Clean up prefix numbers followed by dashes/underscores (e.g. 10-DSC_0339 -> DSC_0339)
  name = name.replace(/^\d+[-_]/, '');
  
  // Replace underscores and dashes with spaces
  name = name.replace(/[-_]+/g, ' ');
  
  // Collapse spaces
  name = name.replace(/\s+/g, ' ').trim();
  
  // Format to Title Case
  if (!name) return 'Untitled Project';
  return name
    .split(' ')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function generate() {
  console.log(`Scanning portfolio directory: ${PORTFOLIO_DIR}`);
  if (!fs.existsSync(PORTFOLIO_DIR)) {
    console.error(`Error: Portfolio directory does not exist at ${PORTFOLIO_DIR}`);
    process.exit(1);
  }

  const result = {
    heroVideo: null,
    logo: null,
    gallery: []
  };

  // Check for logo in root portfolio dir
  const logoPath = path.join(PORTFOLIO_DIR, 'YSS LOGO.png');
  if (fs.existsSync(logoPath)) {
    result.logo = 'Yss potfolio/YSS LOGO.png';
  }

  // Read subfolders
  const files = fs.readdirSync(PORTFOLIO_DIR);
  
  for (const file of files) {
    const fullPath = path.join(PORTFOLIO_DIR, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      // Hero Reel is handled separately
      if (file.toLowerCase() === 'hero reel') {
        const subFiles = fs.readdirSync(fullPath);
        const videoFile = subFiles.find(f => VIDEO_EXTENSIONS.has(path.extname(f).toLowerCase()));
        if (videoFile) {
          result.heroVideo = 'hero reel.mp4';
        }
        continue;
      }

      // Scan items in category directory
      const categoryItems = [];
      const subFiles = fs.readdirSync(fullPath);

      for (const subFile of subFiles) {
        // Skip hidden files
        if (subFile.startsWith('.')) continue;

        const itemFullPath = path.join(fullPath, subFile);
        const itemStat = fs.statSync(itemFullPath);
        
        if (itemStat.isFile()) {
          const ext = path.extname(subFile);
          const type = getMediaType(ext);
          
          if (type) {
            categoryItems.push({
              filename: subFile,
              path: `Yss potfolio/${file}/${subFile}`,
              type: type,
              title: formatTitle(subFile)
            });
          }
        }
      }

      // Only add to gallery if there are items
      if (categoryItems.length > 0) {
        result.gallery.push({
          category: file, // original folder name used as category key
          displayName: formatCategory(file),
          items: categoryItems
        });
      }
    }
  }

  // Write to output file
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(result, null, 2), 'utf-8');
  console.log(`Success! Portfolio JSON generated at ${OUTPUT_FILE}`);
  console.log(`Found ${result.gallery.length} categories.`);
  if (result.heroVideo) console.log(`Found Hero Video: ${result.heroVideo}`);
  if (result.logo) console.log(`Found Logo: ${result.logo}`);
}

generate();
