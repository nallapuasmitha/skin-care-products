# Lumina Skin - Skincare Website

A premium skincare destination featuring AI-powered skin consultations and organic products.

## Deployment on Vercel

This project is built with **React + Vite + Tailwind CSS** and is ready for deployment on [Vercel](https://vercel.com).

### Steps to Deploy:

1.  **Push your code to GitHub/GitLab/Bitbucket.**
2.  **Import your repository into Vercel.**
3.  **Configure Environment Variables:**
    In the Vercel project settings, add the following environment variable:
    *   `GEMINI_API_KEY`: Your Google AI Studio API key.
4.  **Build Settings:**
    Vercel should automatically detect the settings:
    *   **Framework Preset:** Vite
    *   **Build Command:** `npm run build`
    *   **Output Directory:** `dist`
5.  **Deploy!**

### Local Development:

```bash
npm install
npm run dev
```

### Features:
*   **AI Skin Consultant**: Personalized skincare advice using Gemini.
*   **Product Catalog**: Curated organic skincare products.
*   **Shopping Cart**: Real-time cart management.
*   **Responsive UI**: Optimized for all devices.
