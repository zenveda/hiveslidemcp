# HiveSlide MCP - Markdown to Slides

A powerful MCP (Model Context Protocol) server that transforms Markdown text into Google Slides presentations, deployed on Replit.

## 🚀 Features

- **Markdown Parsing**: Convert Markdown to structured blocks
- **Slide Generation**: Create Google Slides presentations from Markdown
- **Real-time Analysis**: Preview and analyze your content before conversion
- **Multiple Export Formats**: PDF, PNG, PPTX support
- **Web Interface**: Easy-to-use web interface for testing
- **API Endpoints**: RESTful API for integration

## 🛠️ Quick Start

1. **Clone and Install**:
   ```bash
   git clone <your-repo-url>
   cd HiveSlideMCP-Replit
   npm install
   ```

2. **Run the Server**:
   ```bash
   npm start
   ```

3. **Access the Web Interface**:
   - Open your browser to `http://localhost:3000`
   - Or use the Replit web interface

## 📝 Usage

### Web Interface
1. Open the web interface
2. Paste your Markdown content
3. Configure options (title, export format)
4. Click "Generate Slides Analysis"
5. Review the results and preview

### API Usage

**Test API Connection**:
```bash
curl http://localhost:3000/api/test
```

**Convert Markdown to Slides**:
```bash
curl -X POST http://localhost:3000/api/md-to-slides \
  -H "Content-Type: application/json" \
  -d '{
    "markdown": "# My Presentation\n\nThis is a test slide.",
    "title": "My Awesome Presentation",
    "export_format": "pdf"
  }'
```

## 🚀 Deployment on Replit

1. **Create New Repl**:
   - Go to [Replit](https://replit.com)
   - Create new Node.js repl
   - Import this repository

2. **Install Dependencies**:
   - Replit will automatically run `npm install`

3. **Run the Server**:
   - Click the "Run" button
   - Or run `npm start` in the console

4. **Access Your App**:
   - Use the Replit web preview
   - Or the generated URL

## 🔍 API Endpoints

### GET `/api/test`
Test API connectivity.

### POST `/api/md-to-slides`
Convert Markdown to slides analysis.

## 🎯 Supported Markdown Elements

- **Headings**: `# H1`, `## H2`, `### H3`, etc.
- **Lists**: `- Item` or `* Item`
- **Paragraphs**: Regular text
- **Line Breaks**: Empty lines

---

**Happy Presenting!** 🎉
