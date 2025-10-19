# GEO AI Landing Page - Quick Reference Card

## 🚀 Essential Commands

```bash
# Development
npm run dev          # Start dev server at http://localhost:3000

# Production
npm run build        # Build for production
npm start            # Start production server

# Deploy
vercel              # Deploy to Vercel
```

---

## 📝 Files to Edit

| What You Want to Change | Edit This File | Line(s) |
|------------------------|---------------|---------|
| Main headline | `app/components/hero.tsx` | 14 |
| Hero button text | `app/components/hero.tsx` | 34 |
| Feature 1 title/description | `app/components/features.tsx` | 12-15 |
| Feature 2 title/description | `app/components/features.tsx` | 16-19 |
| Feature 3 title/description | `app/components/features.tsx` | 20-24 |
| CTA section headline | `app/components/cta.tsx` | 19 |
| Footer contact email | `app/components/footer.tsx` | 13 |
| Footer WeChat ID | `app/components/footer.tsx` | 17 |
| EmailJS credentials | `app/components/email-form.tsx` | 39-47 |
| WeChat QR code | `public/wechat_qr.svg` | Replace file |

---

## 🎨 Color Scheme

Current colors (easily replaceable):

| Element | Current Color | Tailwind Class |
|---------|--------------|----------------|
| Primary button | Blue | `blue-600`, `blue-700` |
| Background | Slate | `slate-50`, `slate-100` |
| Text | Dark slate | `slate-900` |
| Secondary text | Gray | `gray-600` |
| Accents | Blue light | `blue-100` |

**To change colors**: Find and replace `blue-600` with your preferred color (e.g., `purple-600`)

---

## 📱 Component Breakdown

```
Landing Page Layout
│
├── Hero Section
│   ├── Animated headline
│   ├── Subtitle
│   └── Primary CTA button → Opens WeChat QR Modal
│
├── Features Section
│   ├── Feature 1: Content Audit (审计)
│   ├── Feature 2: Optimization (优化)
│   └── Feature 3: Monitoring (监测)
│
├── CTA Section
│   ├── Email/Phone Form → Sends via EmailJS
│   ├── Divider
│   └── WeChat Button → Opens WeChat QR Modal
│
└── Footer
    ├── Contact info
    └── Copyright
```

---

## 🔌 EmailJS Setup (5 Minutes)

1. **Sign up**: [emailjs.com](https://www.emailjs.com/)
2. **Add Gmail service**: Email Services → Add Service
3. **Create template** with variables: `{{email}}`, `{{phone}}`, `{{message}}`
4. **Get credentials**:
   - Service ID: `service_xxxxxxx`
   - Template ID: `template_xxxxxxx`
   - Public Key: `user_xxxxxxxxxxxxxxx`
5. **Update code**: `app/components/email-form.tsx` lines 39-47

---

## 🖼️ Replace WeChat QR Code

### Method 1: Simple replacement
```bash
cp /path/to/your-qr.png public/wechat_qr.svg
```

### Method 2: Different filename
1. Save your QR code as `public/my-qr.png`
2. Edit `app/components/qr-modal.tsx` line 32:
   ```tsx
   src="/my-qr.png"
   ```

---

## 🎯 Key Features

- ✅ Fully responsive (mobile-first)
- ✅ Smooth animations (Framer Motion)
- ✅ Form validation
- ✅ WeChat QR modal
- ✅ Email collection (EmailJS)
- ✅ No backend required
- ✅ SEO-friendly
- ✅ Production-ready

---

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| Components not found | Run `npm install` |
| Build errors | Check `npm run build` output |
| EmailJS not working | Verify credentials in email-form.tsx |
| Modal not opening | Check browser console for errors |
| Styles not applying | Clear `.next` folder: `rm -rf .next` |

---

## 📦 Dependencies Installed

```json
{
  "next": "15.5.5",
  "react": "latest",
  "framer-motion": "latest",
  "@emailjs/browser": "latest",
  "react-hook-form": "latest",
  "lucide-react": "latest",
  "tailwindcss": "v4",
  "shadcn/ui": "latest"
}
```

---

## 🎨 Adding New Sections

### Quick Template

```tsx
// app/components/my-section.tsx
"use client";

import { motion } from "framer-motion";

export function MySection() {
  return (
    <section className="py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto text-center"
      >
        <h2 className="text-3xl font-bold mb-4">
          Your Heading
        </h2>
        <p className="text-gray-600">
          Your content here
        </p>
      </motion.div>
    </section>
  );
}
```

Then add to `app/page.tsx`:
```tsx
import { MySection } from "./components/my-section";

// Add in the component:
<MySection />
```

---

## 🌐 Deploy Checklist

Before deploying:

- [ ] Replaced WeChat QR code
- [ ] Updated all text content
- [ ] Configured EmailJS (or removed form)
- [ ] Tested on mobile
- [ ] Ran `npm run build` successfully
- [ ] Verified all CTAs work
- [ ] Updated footer contact info

---

## 📊 Performance Tips

1. **Optimize images**: Use WebP format for QR code
2. **Lazy load**: Already implemented with Next.js Image
3. **Analytics**: Add Vercel Analytics or Google Analytics
4. **SEO**: Update metadata in `app/layout.tsx`

---

## 🎓 Component Props

### Hero Component
```tsx
<Hero onOpenModal={() => setIsModalOpen(true)} />
```

### CTA Component
```tsx
<CTA onOpenModal={() => setIsModalOpen(true)} />
```

### QRModal Component
```tsx
<QRModal
  open={isModalOpen}
  onOpenChange={setIsModalOpen}
/>
```

---

## 💡 Pro Tips

1. **Test WeChat QR**: Make sure QR code works before launch
2. **Mobile first**: Most users will be on mobile
3. **Fast loading**: Current First Load JS: 189 kB (excellent!)
4. **A/B testing**: Try different headlines post-launch
5. **Analytics**: Track conversion rates

---

## 📞 Quick Links

- [Full README](README.md) - Complete documentation
- [Setup Guide](SETUP.md) - Step-by-step setup
- [Project Summary](PROJECT_SUMMARY.md) - What was built
- [Next.js Docs](https://nextjs.org/docs) - Framework docs
- [shadcn/ui](https://ui.shadcn.com/) - Component library

---

## ⚡ One-Liner Commands

```bash
# Fresh start
rm -rf .next && npm run dev

# Full rebuild
rm -rf .next node_modules && npm install && npm run build

# Deploy
git add . && git commit -m "Deploy" && git push && vercel --prod
```

---

**Keep this reference handy for quick edits!** 🚀

*Location: `/Users/wendazheng/OrbitAI/GEO_Web/geo-landing/`*
