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
   git checkout 8e9cf9da52226148bc6ac838316786a60ca85d7a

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

## ✅ How to Run the Fixed Code

To verify the successful implementation of the `requestIdleCallback` fallback fix:

1.  **Checkout the fixed commit** (The code in your repository's `main` branch might already contain the fix, but this step ensures you are on the specific fixed version).

    ```bash
    git clone https://github.com/Hiralvala563/gsap-safari-fallback-demo.git
    cd gsap-safari-fallback
    git checkout 0e496578d41e3319d44a12d1b66ab0b7a7d59400
    ```
2.  **Start the development server** (if it's not already running)

    ```bash
    yarn dev
    ```

3.  **Open the app in Safari**
    Navigate to: `http://localhost:3000`


4.  **Check the Developer Console**
    Press **⌘ + Option + C**.

    * **Expected Result:** You will **not** see the `ReferenceError`. Instead, you will see the console warning message indicating the successful fallback:
        ```
        requestIdleCallback unsupported. Falling back to setTimeout for GSAP init.
        ```