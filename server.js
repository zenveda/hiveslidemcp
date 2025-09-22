const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Markdown parser function
function parseMarkdown(markdown) {
  const lines = markdown.split('\n');
  return lines.map((line, index) => {
    if (line.startsWith('#')) {
      const level = line.match(/^#+/)[0].length;
      return {
        type: 'heading',
        text: line.replace(/^#+\s*/, ''),
        level: level
      };
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      return {
        type: 'list',
        text: line.replace(/^[-*]\s*/, ''),
        ordered: false
      };
    } else if (line.trim() === '') {
      return {
        type: 'break',
        text: ''
      };
    } else {
      return {
        type: 'paragraph',
        text: line
      };
    }
  }).filter(block => block.text.trim() !== '');
}

// Slide planning function
function planRequests(blocks) {
  return blocks.map((block, index) => ({
    createSlide: {
      slideLayoutReference: { predefinedLayout: 'TITLE_AND_BODY' }
    }
  }));
}

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/api/test', (req, res) => {
  res.json({
    success: true,
    message: 'API is working!',
    timestamp: new Date().toISOString(),
    environment: 'Replit'
  });
});

app.post('/api/md-to-slides', (req, res) => {
  try {
    const { markdown, title, export_format, speaker_notes } = req.body;

    if (!markdown) {
      return res.status(400).json({ 
        success: false,
        error: 'Markdown content is required' 
      });
    }

    // Parse the markdown
    const blocks = parseMarkdown(markdown);
    
    // Generate slide requests
    const requests = planRequests(blocks);

    // Analyze the content
    const analysis = {
      blocks: blocks.length,
      slides: requests.filter(r => r.createSlide).length,
      blockTypes: blocks.reduce((acc, block) => {
        acc[block.type] = (acc[block.type] || 0) + 1;
        return acc;
      }, {}),
      requests: requests.length
    };

    // Return analysis and preview
    const result = {
      success: true,
      analysis,
      presentation: {
        id: `demo-${Date.now()}`,
        title: title || 'Generated Presentation',
        url: `https://docs.google.com/presentation/d/demo-${Date.now()}/edit`,
        exportUrl: export_format && export_format !== 'none' 
          ? `https://docs.google.com/presentation/d/demo-${Date.now()}/export/${export_format}`
          : undefined
      },
      blocks: blocks.map(block => ({
        type: block.type,
        text: block.text ? block.text.substring(0, 100) + '...' : 'N/A',
        preview: block.text || 'N/A'
      })),
      slides: requests.filter(r => r.createSlide).map((req, index) => ({
        slideNumber: index + 1,
        layout: req.createSlide.slideLayoutReference?.predefinedLayout || 'Unknown',
        content: 'Preview content would be here'
      })),
      note: "This is a demo deployment. To enable full Google Slides integration, configure Google API credentials."
    };

    res.json(result);

  } catch (error) {
    console.error('Error processing markdown:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to process markdown',
      message: error.message
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 HiveSlide MCP Server running on port ${PORT}`);
  console.log(`📱 Web interface: http://localhost:${PORT}`);
  console.log(`🔧 API test: http://localhost:${PORT}/api/test`);
});
