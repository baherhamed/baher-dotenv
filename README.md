<div align="center">

<img src="./dotenv/docs/images/logo.png" width="420" alt="Baher Hamed Enterprise Software Engineering Logo"/>

# Baher Dotenv Workspace

Nx workspace for developing and publishing `baher-dotenv`.

<p dir="rtl" align="center">
مساحة عمل مبنية باستخدام Nx لتطوير ونشر مكتبة baher-dotenv
</p>

![Node.js](https://img.shields.io/badge/Node.js-20%2B-green)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![NX](https://img.shields.io/badge/NX-Monorepo-purple)
![Backend](https://img.shields.io/badge/Backend-Node.js-success)
![Package](https://img.shields.io/badge/Package-Public-success)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

</div>

---

## 🇺🇸 English

## Overview

This repository contains the Nx workspace used to develop and publish the `baher-dotenv` package.

`baher-dotenv` is a TypeScript library for Node.js backend applications.
It provides a typed way to define environment variables and load them into `process.env`.

---

## Package

| Package        | Description                                            |
| -------------- | ------------------------------------------------------ |
| `baher-dotenv` | Type-safe environment configuration loader for Node.js |

Package source:

```text
dotenv
```

---

## Installation

```bash
npm install baher-dotenv
```

---

## Development

Install dependencies:

```bash
npm install
```

Build the package:

```bash
npx nx build baher-dotenv
```

Run lint:

```bash
npx nx lint baher-dotenv
```

Reset Nx cache:

```bash
npx nx reset
```

---

## Release

From the workspace root:

```bash
npm run release
```

The release process handles:

```text
clean
version bump
build
publish to npm
create git tag
```

---

## Project Structure

```text
.
├── dotenv/
│   ├── src/
│   │   ├── index.ts
│   │   └── lib/
│   │       └── core/
│   │           ├── constants/
│   │           ├── functions/
│   │           └── types/
│   ├── README.md
│   └── package.json
│
├── release-tools.cjs
├── package.json
├── nx.json
├── tsconfig.json
└── LICENSE
```

---

## License

MIT License.

See [LICENSE](./LICENSE).

---

## 🇪🇬 العربية

## نظرة عامة

هذا المستودع يحتوي على مساحة عمل مبنية باستخدام Nx لتطوير ونشر مكتبة `baher-dotenv`.

مكتبة `baher-dotenv` هي مكتبة TypeScript لتطبيقات Node.js، وتهدف إلى تعريف متغيرات البيئة بطريقة منظمة وآمنة من ناحية الأنواع، ثم تحميل هذه القيم داخل `process.env`.

---

## الحزمة

| الحزمة         | الوصف                                          |
| -------------- | ---------------------------------------------- |
| `baher-dotenv` | مكتبة typed لتحميل إعدادات البيئة داخل Node.js |

مسار كود المكتبة:

```text
dotenv
```

---

## التثبيت

```bash
npm install baher-dotenv
```

---

## التطوير

تثبيت الحزم:

```bash
npm install
```

بناء المكتبة:

```bash
npx nx build baher-dotenv
```

تشغيل lint:

```bash
npx nx lint baher-dotenv
```

إعادة ضبط Nx cache:

```bash
npx nx reset
```

---

## الإصدار والنشر

من جذر المشروع:

```bash
npm run release
```

عملية الإصدار تقوم بتنفيذ الآتي:

```text
تنظيف dist
زيادة رقم الإصدار
بناء المكتبة
نشر الحزمة على npm
إنشاء git tag
```

---

## هيكل المشروع

```text
.
├── dotenv/
│   ├── src/
│   │   ├── index.ts
│   │   └── lib/
│   │       └── core/
│   │           ├── constants/
│   │           ├── functions/
│   │           └── types/
│   ├── README.md
│   └── package.json
│
├── release-tools.cjs
├── package.json
├── nx.json
├── tsconfig.json
└── LICENSE
```

---

## الترخيص

رخصة MIT.

راجع ملف [LICENSE](./LICENSE).
