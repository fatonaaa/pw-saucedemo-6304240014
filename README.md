# Playwright SauceDemo Testing

![Playwright Tests](https://github.com/fatonaaa/pw-saucedemo-6304240014/actions/workflows/playwright.yml/badge.svg)

Repository ini berisi pengujian otomatis aplikasi SauceDemo menggunakan Playwright.

## Cara Menjalankan Test

1. Install dependencies:

```bash
npm install
```

2. Install browser Playwright:

```bash
npx playwright install
```

3. Jalankan seluruh pengujian:

```bash
npx playwright test
```

4. Tampilkan laporan pengujian:

```bash
npx playwright show-report
```

### Menjalankan Test Berdasarkan Browser

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## Struktur Folder

```text
pw-saucedemo/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── pages/
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   ├── InventoryPage.js
│   └── LoginPage.js
├── tests/
│   ├── 01-login-pertama.spec.js
│   ├── checkout.spec.js
│   ├── fixtures.js
│   ├── login.spec.js
│   └── problem-user.spec.js
├── playwright.config.js
├── package.json
└── README.md
```

## CI/CD

Pengujian otomatis dijalankan melalui GitHub Actions menggunakan tiga browser, yaitu Chromium, Firefox, dan WebKit.