# Nola Burger House

A responsive restaurant website for Nola Burger House, featuring a home page, a menu, and restaurant contact information. The site is built with JavaScript and Webpack, with page content rendered dynamically in the browser.

## Features

- Home page with featured dishes and links to other sections
- Menu page with dish descriptions, prices, and photos
- About and contact page with opening hours, phone, email, and location
- Client-side navigation between pages
- Responsive styling and bundled image assets

## Getting Started

### Requirements

- Node.js and npm

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Webpack Dev Server serves the site locally and rebuilds it as you edit source files. Use the local address printed in the terminal.

### Create a production build

```bash
npm run build
```

The production files are generated in `dist/`.

## Project Structure

```text
src/
  Image/          Restaurant and menu images
  about.js        About and contact page
  homePage.js     Home page
  index.js        Application entry point and navigation
  menu.js         Menu content and rendering
  styles.css      Site styles
  template.html   HTML template used by Webpack
webpack.dev.js    Development Webpack configuration
webpack.prod.js   Production Webpack configuration
```

## Technology

- JavaScript (ES modules)
- Webpack 5 and Webpack CLI
- Webpack Dev Server
- CSS, `css-loader`, and `style-loader`
- `html-webpack-plugin` and `html-loader`

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
