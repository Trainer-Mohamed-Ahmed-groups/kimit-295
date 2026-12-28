# Sass Workflow

Quick reference for compiling and watching Sass stylesheets in this project.

## Watch & Compile Commands

| Mode | Command | Description |
| --- | --- | --- |
| **Folder** | `sass -w sass:css` | Watch the entire `sass/` folder and compile into `css/`. |
| **Single file** | `sass -w sass/style.scss css/style.css` | Watch `sass/style.scss` and compile it to `css/style.css`. |
| **Compressed** | `sass -w sass/style.scss css/style.css --style=compressed` | Watch and compile minified CSS for production. |

### Copy-Paste Snippets

```bash
# Track folders
sass -w sass:css

# Track a single file
sass -w sass/style.scss css/style.css

# Output compressed CSS
sass -w sass/style.scss css/style.css --style=compressed
```

## Project Structure

```text
.
├── css/
│   ├── style.css
│   └── style.css.map
├── js/
│   └── main.js
├── sass/
│   ├── components/
│   │   └── _button.scss
│   ├── helpers/
│   │   └── _mixins.scss
│   ├── layout/
│   │   ├── _footer.scss
│   │   └── _nav.scss
│   ├── variables/
│   │   └── _variables.scss
│   └── style.scss
├── index.html
└── README.md
```

> **Note:** `sass/style.scss` is the main entry point and imports partials using `@use`.

