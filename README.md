# 🧩 GSAP Safari Fallback Demo

This repository demonstrates how to safely initialize **GSAP** animations in **Safari** by providing a fallback for the unsupported `requestIdleCallback` API.

---

## 🐞 Problem Overview

Safari (macOS/iOS) does **not support** the [`requestIdleCallback`](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestIdleCallback#browser_compatibility) API.  
If GSAP initialization depends on it, animations may fail to run, showing the following console error:


This means any animation setup wrapped inside `requestIdleCallback` will **never execute** in Safari, while working fine in **Chrome**, **Edge**, or **Firefox**.

---

## 💥 Impact

- GSAP animations fail to start on Safari browsers.
- ScrollTrigger-based animations do not initialize.
- UI elements relying on GSAP remain static.
- Users on macOS/iOS experience a broken layout or missing animations.

---

## 🧪 How to Reproduce the Error

To replicate the issue on your local environment:

1. **Clone this repository**
   ```bash
   git clone https://github.com/Hiralvala563/gsap-safari-fallback-demo.git
   cd gsap-safari-fallback

2. **Install dependencies**
   ```bash
   yarn install

3. **Start the development server**
   ```bash
   yarn dev

4. **Open the app in Safari**
   Navigate to: `http://localhost:3000`

5. **Check the Developer Console**
   Press **⌘ + Option + C**.
   You’ll see an error message similar to:
   ReferenceError: Can't find variable: requestIdleCallback


This confirms that GSAP initialization failed in Safari due to lack of `requestIdleCallback` support.   