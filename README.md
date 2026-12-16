# AI Prompt Gallery

A futuristic, responsive gallery for exploring AI-generated artwork and the prompts behind each creation.

**[Live Demo](https://armanforouharfard.github.io/ai-prompt-gallery/)** · **[GitHub Repository](https://github.com/ArmanForouharfard/ai-prompt-gallery)**

## Overview

AI Prompt Gallery brings visual experiments and their prompts together in one place. Browse artwork, explore the details behind each piece, and copy prompts to experiment with your own generations.

## Features

- Responsive gallery with a dark, futuristic visual style
- Search artwork by title, category, description, tool, or prompt
- Filter artwork by category
- Open detailed artwork previews
- View prompt details, generation tool, and creation date
- Copy prompts to the clipboard
- Keyboard-accessible interactions and reduced-motion support

## Getting Started

No installation or build process is required.

1. Clone the repository:
   ```bash
   git clone https://github.com/ArmanForouharfard/ai-prompt-gallery.git
   ```
2. Open the project folder.
3. Launch `index.html` in your browser, or use the VS Code Live Server extension.

## Project Structure

```text
ai-prompt-gallery/
├── index.html    # Page structure
├── styles.css    # Styling and responsive layout
├── app.js        # Artwork data and gallery functionality
└── README.md
```

## Customizing the Gallery

The artwork collection is managed in the `artworks` array inside `app.js`.

To add or replace an artwork, update its:

- `title`
- `category`
- `date`
- `tool`
- `image`
- `description`
- `prompt`

Place local images in your project and use their relative paths in the `image` property. The current sample artwork and prompts are demonstration content and can be replaced with your own creations.

## Technologies

- HTML5
- CSS3
- JavaScript (Vanilla)

---

Created as a personal project for showcasing AI-generated visual experiments.
