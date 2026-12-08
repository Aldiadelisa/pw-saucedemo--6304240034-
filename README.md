# Otomasi Pengujian dengan Playwright & GitHub Actions

![Playwright Tests](https://github.com/<Aldiadelisa>/pw-saucedemo-<6304240034>/actions/workflows/playwright.yml/badge.svg)

Proyek praktikum mata kuliah **Pengujian dan Pemeliharaan Perangkat Lunak** (D4 Rekayasa Perangkat Lunak, Politeknik Negeri Bengkalis) menggunakan Playwright, Page Object Model (POM), dan GitHub Actions[cite: 1].

## Struktur Folder

```text
pw-saucedemo/
├── .github/workflows/playwright.yml
├── pages/
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
├── tests/
│   ├── 01-login-pertama.spec.js
│   ├── fixtures.js
│   ├── login.spec.js
│   ├── checkout.spec.js
│   └── problem-user.spec.js
├── playwright.config.js
├── package.json
└── README.md