# Floating Menu UI Upgrade

A runnable recreation of the supplied video with a Basic Menu and a Premium Radial Menu.

## What is included

### Basic menu
- Circular purple trigger button.
- Click to expand four actions in the cardinal directions: Home, Notifications, Profile and Work.
- Trigger changes from plus to close icon.
- Clicking an action closes the menu and displays a confirmation toast.

### Premium menu
- Larger purple gradient floating trigger with glow and shadow.
- Five radial actions: Briefcase, Profile, Notifications, Home and Settings.
- Staggered radial open/close animation.
- Hover feedback, accessible labels and Escape-to-close behavior.

## Run locally

No build step or dependencies required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000 in your browser. You can also open `index.html` directly.

## Project structure

```text
floating-menu-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source extraction note

The video shows a Floating Menu UI Upgrade. The visible code panel references a premium radial menu, a trigger button, radial menu items, and icons corresponding to Home, User, Briefcase, Bell and Gear/Settings. The source panel is too small to recover every original line reliably. This project follows those visible concepts and reproduces the UI and interactions as a complete runnable implementation; it is not claimed to be the exact original source code.
