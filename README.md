# Caesar Cipher Playground

This project extends the original `caesar_cipher.py` command-line script with a browser-based experience suitable for demonstrations or coursework.

## Structure

- `caesar_cipher.py` – reference implementation of the algorithm in Python.
- `index.html` – semantic markup for the interactive tool.
- `styles.css` – responsive styles with light/dark themes.
- `main.js` – client-side logic that mirrors the Python implementation and drives the UI.

## Getting started

1. Open `index.html` in any modern browser (no build tools required).
2. Choose Encrypt/Decrypt, enter a message, and adjust the shift slider or number input.
3. Submit to see the transformed text, and review your recent runs in the history panel.

## Notes

- History is stored locally in `localStorage` and capped at 10 entries.
- The UI honors the system color scheme but can be toggled manually.
- All logic stays true to the Python version, making it easy to compare implementations or port improvements between languages.
