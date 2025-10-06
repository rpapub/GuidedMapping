# reveal.js Slides for GuidedMapping

This guide explains how to create and manage reveal.js presentations for the GuidedMapping project with custom Solarized Light theming.

---

## Quick Start

### Create a New Presentation

1. **Create a markdown file** in `docs/slides/<your-topic>/`:
   ```bash
   mkdir -p docs/slides/my-presentation
   nano docs/slides/my-presentation/slides.md
   ```

2. **Add your content** using markdown with slide separators:
   ```markdown
   # My Presentation

   ## Subtitle

   ---

   ## Slide 2

   Content here

   ---

   ## Slide 3
   ```

3. **Register in conf.py**:
   ```python
   (os.path.join("docs", "slides", "my-presentation", "slides.md"), "slides/my-presentation", "slide.tmpl"),
   ```

4. **Build and preview**:
   ```bash
   make build
   make serve
   # Visit: http://localhost:8000/slides/my-presentation/slides/
   ```

---

## Markdown Syntax

### Slide Separators

```markdown
# Title Slide

Content

---

## Horizontal Slide 2

More content

--

## Vertical Sub-slide

Press down arrow to see this

---

## Back to Horizontal
```

- `---` creates horizontal slides (left/right navigation)
- `--` creates vertical slides (up/down navigation)

### Speaker Notes

```markdown
## My Slide

Visible slide content

Note: This text only appears in speaker notes (press 'S')
```

### Fragments (Step-by-step Reveals)

```markdown
## Incremental Content

First visible immediately

<!-- .element: class="fragment" -->
Appears on next click

- Bullet 1 <!-- .element: class="fragment" -->
- Bullet 2 <!-- .element: class="fragment" -->
- Bullet 3 <!-- .element: class="fragment" -->
```

### Slide Attributes

```markdown
<!-- .slide: data-background="#cb4b16" -->
## Orange Background

<!-- .slide: data-transition="zoom" -->
## Zooming Transition
```

Available transitions: `none`, `fade`, `slide`, `convex`, `concave`, `zoom`

### Code Blocks

````markdown
```typescript
function hello(name: string): string {
  return `Hello, ${name}!`;
}
```
````

With line highlighting:

````markdown
```typescript [1-2|3|4-5]
function calculate(a: number, b: number) {
  const sum = a + b;
  const product = a * b;
  return { sum, product };
}
```
````

---

## Styling

### Custom CSS Classes

The Solarized theme provides utility classes:

```markdown
<span class="text-orange">Orange text</span>
<span class="text-blue">Blue text</span>
<span class="text-green">Green text</span>
<span class="text-small">Small text</span>
<span class="text-large">Large text</span>
```

### Solarized Colors

```markdown
**Bold text** (automatically styled in orange)
*Italic text*
`inline code`

> Blockquote with Solarized styling
```

---

## Navigation

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| **← / →** | Previous/Next horizontal slide |
| **↑ / ↓** | Previous/Next vertical slide |
| **Space** | Next slide (horizontal then vertical) |
| **ESC** | Slide overview mode |
| **S** | Speaker notes window |
| **F** | Fullscreen mode |
| **B** / **.** | Pause/Blackout |
| **?** | Help overlay |
| **Alt+Click** | Zoom into element |

### Overview Mode

Press `ESC` to see all slides at once. Click any slide to jump to it.

---

## Speaker Notes

### Opening Speaker View

1. Press **'S'** while viewing presentation
2. A new window opens showing:
   - Current slide
   - Next slide preview
   - Speaker notes
   - Elapsed time timer

### Writing Notes

```markdown
## My Slide

Audience sees this

Note: Only speakers see this
- Talking points
- Reminders
- Details to mention
```

---

## Export to PDF

### Method 1: Print to PDF

1. Add `?print-pdf` to URL:
   ```
   http://localhost:8000/slides/my-presentation/slides/?print-pdf
   ```

2. Use browser's Print function (Ctrl+P / Cmd+P)

3. Choose "Save as PDF"

4. Use these settings:
   - Layout: Landscape
   - Margins: None
   - Background graphics: Yes

### Method 2: decktape (Recommended for FullHD PDFs)

**Automated Generation** - Generate FullHD (1920x1080) PDFs for all slide decks:

```bash
# One-time setup
make slides-pdf-install

# Terminal 1: Start dev server
make serve

# Terminal 2: Generate PDFs
make slides-pdf
```

This generates:
- `output/slides/pdfs/guidedmapping-example-slides.pdf`
- `output/slides/pdfs/guidedmapping-operations-slides.pdf`
- `output/slides/pdfs/guidedmapping-styleguide-slides.pdf`

**Manual decktape Usage**:

```bash
# Install decktape
npm install -g decktape

# Generate single PDF at FullHD resolution
decktape reveal --size 1920x1080 --fragments \
  http://localhost:8000/slides/operations/ \
  operations-slides.pdf
```

**Benefits of decktape**:
- ✅ High-quality FullHD (1920x1080) output
- ✅ Better rendering than browser print
- ✅ Preserves fragments and animations
- ✅ Consistent across platforms
- ✅ Automated batch generation

---

## Advanced Features

### Two-Column Layouts

```markdown
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">

<div>

**Left Column**
- Item 1
- Item 2

</div>

<div>

**Right Column**
- Item 3
- Item 4

</div>

</div>
```

### Images

```markdown
![Alt text](path/to/image.png)

<!-- Remove border/shadow -->
![Alt text](path/to/image.png) <!-- .element: class="plain" -->
```

### Videos

```markdown
<video data-autoplay src="video.mp4"></video>
```

### Background Images

```markdown
<!-- .slide: data-background-image="path/to/image.jpg" -->
<!-- .slide: data-background-size="cover" -->
<!-- .slide: data-background-opacity="0.5" -->
```

---

## Configuration

### Template Customization

Edit `themes/cprima/templates/slide.tmpl` to:
- Change reveal.js version
- Modify initialization options
- Add custom plugins
- Adjust default settings

### Theme Customization

Edit `themes/cprima/assets/css/slides-solarized.css` to:
- Adjust Solarized colors
- Change fonts
- Modify spacing
- Add custom animations

### Current Settings

```javascript
Reveal.initialize({
  hash: true,
  slideNumber: 'c/t',
  controls: true,
  progress: true,
  center: true,
  transition: 'slide',
  // ... more options in slide.tmpl
});
```

---

## Tips & Best Practices

### Content

- **One concept per slide** - Keep slides focused
- **Minimize text** - Slides supplement your talk
- **Use visuals** - Diagrams, code, examples
- **Speaker notes** - Put details in notes, not on slides

### Design

- **Consistent styling** - Use provided utility classes
- **Readable code** - Keep code blocks concise
- **High contrast** - Solarized colors ensure readability
- **Test on projector** - Preview before presenting

### Technical

- **Test locally** - Always `make serve` before presenting
- **Backup PDF** - Export PDF as fallback
- **Practice navigation** - Learn keyboard shortcuts
- **Check timing** - Use speaker view timer

---

## Troubleshooting

### Slides Not Building

```bash
# Clean rebuild
uv run nikola clean
uv run nikola build
```

### Markdown Not Rendering

Check separators are on their own line:

```markdown
Correct:

---

Wrong:
Content---
More content
```

### Speaker Notes Not Showing

- Press 'S' to open speaker window
- Check browser popup blocker
- Ensure `Note:` prefix on new line

### Code Not Highlighting

- Check language tag: ` ```typescript `
- Verify closing backticks: ` ``` `
- Check for special characters in code

### Custom CSS Not Loading

1. Check file path in `slide.tmpl`
2. Rebuild: `make build`
3. Hard refresh: Ctrl+Shift+R / Cmd+Shift+R

---

## Resources

### reveal.js Documentation

- [Official Docs](https://revealjs.com/)
- [Markdown Guide](https://revealjs.com/markdown/)
- [Themes](https://revealjs.com/themes/)
- [Plugins](https://revealjs.com/plugins/)

### Solarized

- [Solarized Homepage](https://ethanschoonover.com/solarized/)
- [Color Values](https://github.com/altercation/solarized)

### Examples

- [Test Slides](/slides/test/example/) - Comprehensive demo
- [reveal.js Demo](https://revealjs.com/demo/) - Official examples

---

## File Structure

```
docs/slides/
├── index.md              # Slides landing page (story.tmpl)
├── README_SLIDES.md      # This file
└── <topic>/
    └── slides.md         # Presentation (slide.tmpl)

themes/cprima/
├── templates/
│   └── slide.tmpl        # reveal.js template
└── assets/css/
    └── slides-solarized.css  # Custom theme
```

---

## Version Information

- **reveal.js**: 5.0.4 (via CDN)
- **Nikola**: 8.3.0+
- **Theme**: Custom Solarized Light
- **Template Engine**: Mako

---

*For general Nikola documentation, see [README_NIKOLA.md](README_NIKOLA.md)*
