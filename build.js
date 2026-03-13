const fs = require('fs');
const path = require('path');

const build = () => {
  console.log('Starting build...');

  try {
    const htmlTemplate = fs.readFileSync(path.join(__dirname, 'src', 'index.html'), 'utf-8');
    const cssContent = fs.readFileSync(path.join(__dirname, 'src', 'style.css'), 'utf-8');
    const jsTemplate = fs.readFileSync(path.join(__dirname, 'src', 'app.js'), 'utf-8');
    const talksData = fs.readFileSync(path.join(__dirname, 'data', 'talks.json'), 'utf-8');

    const jsContent = jsTemplate.replace('const talks = [];', `const talks = ${talksData};`);

    const finalHtml = htmlTemplate
      .replace('</head>', `<style>${cssContent}</style></head>`)
      .replace('</body>', `<script>${jsContent}</script></body>`);

    fs.writeFileSync('index.html', finalHtml);

    console.log('Build successful! index.html has been generated.');
  } catch (error) {
    console.error('Build failed:', error);
  }
};

build();
