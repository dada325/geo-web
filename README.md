# GEO AI Exposure Audit - Landing Page

A high-conversion, YC-style landing page for GEO AI Exposure Audit - helping brands optimize their visibility in AI search engines like ChatGPT.

## 🎯 Overview

This is a modern, responsive landing page built with Next.js 15, featuring:

- **Beautiful UI**: Built with shadcn/ui and Tailwind CSS
- **Smooth Animations**: Powered by Framer Motion
- **WeChat Integration**: QR code modal for easy contact
- **Waitlist System**: Email collection via EmailJS (no backend needed)
- **Fully Responsive**: Mobile-first design
- **Production Ready**: Optimized for deployment on Vercel

## 📁 Project Structure

```
geo-landing/
├── app/
│   ├── page.tsx                 # Main landing page
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── components/
│       ├── hero.tsx             # Hero section with animated headline
│       ├── features.tsx         # 3-column feature showcase
│       ├── cta.tsx              # Call-to-action section
│       ├── qr-modal.tsx         # WeChat QR code modal
│       ├── email-form.tsx       # Email/phone collection form
│       └── footer.tsx           # Footer component
├── components/
│   └── ui/                      # shadcn/ui components
├── lib/
│   └── utils.ts                 # Utility functions
├── public/
│   └── wechat_qr.svg           # WeChat QR code placeholder
└── package.json
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure EmailJS (Optional)

If you want to collect email submissions:

1. Go to [EmailJS](https://www.emailjs.com/)
2. Create a free account
3. Set up a service (e.g., Gmail)
4. Create an email template
5. Get your credentials:
   - Service ID
   - Template ID
   - Public Key

6. Update the credentials in `app/components/email-form.tsx`:

```tsx
await emailjs.send(
  'YOUR_SERVICE_ID',      // Replace this
  'YOUR_TEMPLATE_ID',     // Replace this
  {
    email: data.email,
    phone: data.phone || '未提供',
  },
  'YOUR_PUBLIC_KEY'       // Replace this
);
```

### 3. Replace WeChat QR Code

Replace the placeholder QR code with your actual WeChat QR code:

```bash
# Replace public/wechat_qr.svg with your QR code image
# Supported formats: .svg, .png, .jpg
cp /path/to/your/qr-code.png public/wechat_qr.svg
```

Or update the image reference in `app/components/qr-modal.tsx` if using a different filename.

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Customization

### Update Content

Edit the text content in each component file:

- **Hero headline**: `app/components/hero.tsx`
- **Features**: `app/components/features.tsx`
- **CTA text**: `app/components/cta.tsx`
- **Footer info**: `app/components/footer.tsx`

### Change Colors

The project uses Tailwind CSS. Main colors are:

- Primary: Blue (blue-600, blue-700)
- Background: Slate (slate-50, slate-100)
- Text: Slate (slate-900, gray-600)

Update colors in component files or modify `app/globals.css` for theme-wide changes.

### Add More Sections

Create new components in `app/components/` and import them in `app/page.tsx`:

```tsx
import { NewSection } from "./components/new-section";

// Add to Home component
<NewSection />
```

## 📧 EmailJS Setup Guide

### Template Example

Create an EmailJS template with these variables:

```
New Waitlist Signup for GEO AI

Email: {{email}}
Phone: {{phone}}

Submitted at: {{timestamp}}
```

### Testing EmailJS

You can test without EmailJS configured - the form will show an error but won't break the page.

For testing, you can use these mock credentials:
- Service ID: `service_test123`
- Template ID: `template_test123`
- Public Key: `user_test123`

(These won't actually send emails but allow you to test the UI)

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub

2. Import to Vercel:
   ```bash
   npm install -g vercel
   vercel
   ```

3. Follow the prompts

4. Your site will be live at: `https://your-project.vercel.app`

### Environment Variables

If you want to keep EmailJS credentials secure, create a `.env.local` file:

```bash
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

Then update `email-form.tsx` to use these variables:

```tsx
await emailjs.send(
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
  process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
  // ... data
  process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
);
```

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **Email**: EmailJS
- **Language**: TypeScript

## 📱 Features

### Hero Section
- Animated headline with Framer Motion
- Clear value proposition
- Primary CTA button (opens WeChat QR modal)

### Features Section
- 3-column responsive grid
- Icon + title + description
- Animated entrance on scroll
- Benefits:
  - 📊 内容审计 (Content Audit)
  - ⚙️ 优化策略 (Optimization Strategy)
  - 🔍 竞争监测 (Competitor Monitoring)

### CTA Section
- Email/phone collection form
- Alternative WeChat button
- Success state with animation
- Form validation

### WeChat QR Modal
- Clean dialog design
- Prominent QR code display
- Clear instructions
- Easy to close

### Footer
- Contact information
- Social proof
- Copyright notice

## 🎯 Conversion Optimization

This landing page is designed for maximum conversion:

1. **Clear Value Prop**: Immediately addresses pain point
2. **Multiple CTAs**: WeChat QR and email form
3. **Social Proof**: Professional design builds trust
4. **Low Friction**: No account creation required
5. **Mobile Optimized**: Perfect on all devices

## 🔧 Troubleshooting

### Components not rendering?
- Check that all components are in `app/components/`
- Verify imports in `app/page.tsx`

### Animations not working?
- Ensure Framer Motion is installed: `npm install framer-motion`

### EmailJS errors?
- Verify your credentials are correct
- Check EmailJS dashboard for quota limits
- Ensure template variables match

### Build errors?
- Run `npm run build` to check for TypeScript errors
- Fix any linting issues: `npm run lint`

## 📝 License

MIT License - feel free to use this for your own projects!

## 🤝 Support

For issues or questions:
- Create an issue in the repository
- Contact: contact@geo.ai
- WeChat: @geo_founder

---

**Built with ❤️ for GEO AI** | Making brands visible in the AI era
