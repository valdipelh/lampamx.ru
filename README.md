# Lampa - Multilingual Website

![lampamx pic](public/lampamx.png)

A modern, multilingual website for the Lampa media center application and its plugins.

## 🌐 Live Website

Visit: [https://lampamx.com](https://lampamx.com)

## 🚀 Features

- **Multilingual Support**: Russian, Ukrainian, Kazakh, and Uzbek
- **Automatic Language Detection**: Based on browser language preferences
- **SEO Optimized**: Dynamic meta tags, structured data, sitemap generation
- **Responsive Design**: Mobile-first approach with TailwindCSS
- **Modern UI**: Clean design with smooth animations and micro-interactions
- **Plugin Documentation**: Comprehensive guides for all Lampa plugins

## 🌍 Supported Languages

- 🇷🇺 **Russian** (default) - `/`
- 🇺🇦 **Ukrainian** - `/ua/`
- 🇰🇿 **Kazakh** - `/kz/`
- 🇺🇿 **Uzbek** - `/uz/`

## 📱 Pages

### Homepage
- Introduction to Lampa media center
- Key features showcase
- Call-to-action buttons for installation and documentation

### Plugins (`/plugins/`)
Detailed information about available plugins:
- **Кинопоиск** - Movie list integration from Kinopoisk "Watch Later" folder
- **Кинопоиск Оценки** - Rating system with movie facts and trailers
- **Synology DLNA** - Media server integration for video/photo viewing
- **Synology NAS Balancer** - NAS as video source with search capabilities
- **Настройка шапки** - Interface header customization
- **Статистика** - Viewing statistics with yearly summaries

### Documentation (`/docs/`)
- Installation guides
- Plugin setup instructions
- Configuration tutorials

### Contacts (`/contacts/`)
- GitHub repository links
- Feedback form
- Community information

## 🛠 Technical Stack

- **Framework**: [Astro.js](https://astro.build/) v5.2.5
- **Styling**: [TailwindCSS](https://tailwindcss.com/) v3.4.17
- **Internationalization**: Custom i18n solution with JSON locale files
- **SEO**: Sitemap generation, structured data, meta tags optimization
- **Performance**: Optimized loading, responsive images, modern web standards

## 🏗 Project Structure

```
/
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── Header.astro       # Navigation with language switcher
│   │   └── Footer.astro       # Site footer with links
│   ├── layouts/
│   │   └── Layout.astro       # Base layout with SEO optimization
│   ├── locales/
│   │   ├── ru.json           # Russian translations
│   │   ├── ua.json           # Ukrainian translations
│   │   ├── kz.json           # Kazakh translations
│   │   └── uz.json           # Uzbek translations
│   ├── pages/
│   │   ├── index.astro       # Russian homepage
│   │   ├── plugins/
│   │   ├── docs/
│   │   ├── contacts/
│   │   ├── ua/               # Ukrainian pages
│   │   ├── kz/               # Kazakh pages
│   │   └── uz/               # Uzbek pages
│   └── utils/
│       └── i18n.ts           # Internationalization utilities
├── astro.config.mjs          # Astro configuration
├── tailwind.config.mjs       # TailwindCSS configuration
└── package.json
```

## 🚀 Development

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🌐 Internationalization

The website uses a custom i18n solution with:
- JSON-based translation files in `/src/locales/`
- Automatic browser language detection
- Manual language switcher in header
- Clean URL structure with language prefixes
- SEO-optimized alternate language links

### Adding New Languages
1. Create a new JSON file in `/src/locales/`
2. Add the locale to `astro.config.mjs`
3. Update the i18n utility functions
4. Create corresponding page structure

## 📊 SEO Features

- Dynamic meta tags per page and language
- Schema.org structured data for software application
- Automatic sitemap generation
- Robots.txt configuration
- Clean semantic HTML structure
- Optimized for Yandex and Google search engines

## 🔗 Related Links

- **Main Repository**: [https://github.com/and7ey/lampa](https://github.com/and7ey/lampa)
- **Plugin Collection**: [https://and7ey.github.io/lampa/](https://and7ey.github.io/lampa/)
- **Astro Documentation**: [https://docs.astro.build](https://docs.astro.build)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

For support and questions:
- Visit our [GitHub repository](https://github.com/and7ey/lampa)
- Use the contact form on the website
- Check the documentation pages

---

Built with ❤️ using Astro.js and TailwindCSS
