# GEO AI Landing Page - Quick Setup Guide

## ⚡ 5-Minute Setup

### Step 1: Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

Your landing page is now live locally!

---

## 🎨 Customize Your Page

### Replace the WeChat QR Code

**Option A: Use your own image**
```bash
# Save your QR code as wechat_qr.png or wechat_qr.svg in the public/ folder
cp /path/to/your-qr.png public/wechat_qr.svg
```

**Option B: Update the path**
Edit [app/components/qr-modal.tsx](app/components/qr-modal.tsx#L32) and change:
```tsx
src="/wechat_qr.svg"  // Change to your image path
```

### Update Text Content

| What to Change | File Location |
|---------------|---------------|
| Main headline | [app/components/hero.tsx:14](app/components/hero.tsx#L14) |
| Feature descriptions | [app/components/features.tsx:12-27](app/components/features.tsx#L12) |
| Call-to-action text | [app/components/cta.tsx:19](app/components/cta.tsx#L19) |
| Footer contact info | [app/components/footer.tsx:13](app/components/footer.tsx#L13) |

---

## 📧 Setup EmailJS (Optional)

### Get EmailJS Credentials (5 minutes)

1. Visit [EmailJS.com](https://www.emailjs.com/) and sign up
2. Go to **Email Services** → Add Service (Gmail recommended)
3. Go to **Email Templates** → Create Template
4. Use this template:

```
New GEO AI Waitlist Signup

Email: {{email}}
Phone: {{phone}}
Message: {{message}}

Timestamp: {{timestamp}}
```

5. Get your credentials from the dashboard:
   - **Service ID**: Found in Email Services tab
   - **Template ID**: Found in Email Templates tab
   - **Public Key**: Found in Account → API Keys

### Add Credentials to Your Project

Edit [app/components/email-form.tsx:39-47](app/components/email-form.tsx#L39):

```tsx
await emailjs.send(
  'service_xxxxxxx',    // Your Service ID
  'template_xxxxxxx',   // Your Template ID
  {
    email: data.email,
    phone: data.phone || '未提供',
  },
  'user_xxxxxxxxxxxxxxx'  // Your Public Key
);
```

**Note**: Without EmailJS setup, the form will still work but show an error. Users can still add you via WeChat!

---

## 🚀 Deploy to Production

### Deploy to Vercel (Recommended - 2 minutes)

1. Push your code to GitHub:
```bash
git add .
git commit -m "Initial GEO AI landing page"
git push
```

2. Go to [vercel.com](https://vercel.com) and:
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

3. Your site will be live at: `https://your-project.vercel.app`

### Custom Domain (Optional)

In Vercel dashboard:
1. Go to Settings → Domains
2. Add your domain (e.g., `geoai.site`)
3. Follow DNS instructions

---

## ✅ Pre-Launch Checklist

Before going live, make sure you've:

- [ ] Replaced the WeChat QR code placeholder with your real QR code
- [ ] Updated the hero headline and subtext
- [ ] Configured EmailJS credentials (or removed the form)
- [ ] Updated contact information in the footer
- [ ] Tested the page on mobile devices
- [ ] Tested both CTA buttons (WeChat modal + Email form)
- [ ] Run `npm run build` to check for errors

---

## 🎯 Key Features Ready to Use

### 1. WeChat QR Modal
Click any "添加微信" button to see the modal in action.

### 2. Animated Scroll Effects
Scroll down to see the features section animate in.

### 3. Email Form Validation
Try submitting the email form with invalid data to see validation.

### 4. Mobile Responsive
Resize your browser to see the responsive design.

---

## 🔧 Common Customizations

### Change the Color Scheme

Primary color is blue. To change to a different color:

1. Find and replace in all component files:
   - `blue-600` → `purple-600` (or any Tailwind color)
   - `blue-700` → `purple-700`
   - `blue-100` → `purple-100`

### Add a New Section

1. Create a new component in `app/components/`:
```tsx
// app/components/pricing.tsx
"use client";

export function Pricing() {
  return (
    <section className="py-20 px-4">
      <h2>Pricing content here</h2>
    </section>
  );
}
```

2. Import it in [app/page.tsx](app/page.tsx):
```tsx
import { Pricing } from "./components/pricing";

// Add where you want it to appear:
<Pricing />
```

### Remove the Email Form

If you only want WeChat contact:

1. Edit [app/components/cta.tsx](app/components/cta.tsx)
2. Remove the `<EmailForm />` component
3. Keep only the WeChat button

---

## 📞 Need Help?

- **README**: Full documentation in [README.md](README.md)
- **Email**: contact@geo.ai
- **WeChat**: @geo_founder

---

## 🎉 You're Ready!

Your landing page is fully functional and ready to collect leads!

**Next Steps:**
1. Run `npm run dev` to preview
2. Customize your content
3. Deploy to Vercel
4. Share your landing page!

Good luck with your launch! 🚀
