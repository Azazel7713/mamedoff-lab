# Mamedoff Lab Portfolio Website

Modern və yaradıcı portfolio veb saytı Azərbaycan dilində. Bu layihə Next.js, TailwindCSS, Framer Motion və Three.js istifadə edərək hazırlanıb.

## ✨ Xüsusiyyətlər

- 🎨 **Modern dizayn**: Cinematic black & white stil
- 🚀 **3D animasiyalar**: Three.js ilə interaktiv 3D elementlər
- 📱 **Responsive**: Bütün cihazlarda mükəmməl görünüş
- 🎭 **Smooth animasiyalar**: Framer Motion ilə professional animasiyalar
- 🔐 **Gizli admin panel**: Portfolio idarəetməsi üçün
- 🌐 **Azərbaycan dili**: Tam yerli dildə

## 🛠️ Texnologiyalar

- **Frontend**: Next.js 14, React 18
- **Styling**: TailwindCSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, React Three Fiber
- **Icons**: Lucide React
- **Language**: TypeScript

## 📦 Quraşdırma

1. **Dependencies yükləyin:**
```bash
npm install
```

2. **Development server başladın:**
```bash
npm run dev
```

3. **Brauzerinizdə açın:**
```
http://localhost:3000
```

## 🔐 Admin Panel

Admin panelə daxil olmaq üçün:
- URL: `/admin-secret`
- İstifadəçi adı: `admin`
- Şifrə: `mamedoff2024`

## 📁 Layihə strukturu

```
Mamedoff Lab/
├── app/                    # Next.js app directory
│   ├── admin-secret/      # Admin panel
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── public/                 # Static assets
│   └── images/            # Images and photos
│       └── profile-photo.jpg # Professional profile photo
├── components/             # React components
│   ├── AboutSection.tsx   # About section
│   ├── ContactSection.tsx # Contact section
│   ├── CustomCursor.tsx   # Custom cursor
│   ├── HeroSection.tsx    # Hero section
│   ├── Logo.tsx           # Mamedoff Lab logo
│   ├── Navigation.tsx     # Navigation
│   ├── Particles3D.tsx    # 3D particles
│   ├── PortfolioSection.tsx # Portfolio section
│   ├── ProfileImage.tsx   # Professional profile photo
│   └── ServicesSection.tsx # Services section
├── package.json           # Dependencies
├── tailwind.config.js     # TailwindCSS config
├── tsconfig.json          # TypeScript config
└── README.md              # Documentation
```

## 🎨 Dizayn sistemi

### Rənglər
- **Primary**: #000000 (Qara)
- **Secondary**: #FFFFFF (Ağ)
- **Accent**: #1A1A1A (Tünd boz)
- **Light Gray**: #EAEAEA (Açıq boz)

### Şriftlər
- **Display**: Neue Haas Grotesk Display Pro / Montserrat
- **Body**: Inter / Manrope

### Ölçülər
- **Hero**: 80px (font-weight: 900)
- **Subtitle**: 36px (font-weight: 500)
- **Body**: 18px (font-weight: 400)

## 🚀 Production build

Production üçün build edin:
```bash
npm run build
npm start
```

## 🌐 Деплой на бесплатный хостинг

### Vercel (Рекомендую):
1. Перейдите на [vercel.com](https://vercel.com)
2. Войдите через GitHub
3. Нажмите "New Project"
4. Выберите репозиторий `mamedoff-lab`
5. Нажмите "Deploy"

**Ваш сайт будет доступен по адресу:** `mamedoff-lab.vercel.app`

📖 **Подробные инструкции:** [DEPLOY.md](./DEPLOY.md)
⚡ **Быстрый деплой:** [QUICK_DEPLOY.md](./QUICK_DEPLOY.md)

## 📱 Responsive breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Customization

### Rəngləri dəyişmək
`tailwind.config.js` faylında `colors` bölməsini redaktə edin.

### Şriftləri dəyişmək
`globals.css` faylında Google Fonts importunu dəyişin.

### Animasiyaları dəyişmək
`tailwind.config.js` faylında `keyframes` və `animation` bölmələrini redaktə edin.

## 📞 Dəstək

Hər hansı sual və ya problem üçün əlaqə saxlayın:
- Email: ruslan9bar@gmail.com
- WhatsApp/Telegram: +994 50 888 23 20

## 📄 License

Bu layihə MIT lisenziyası altında yayımlanıb.

---

**Mamedoff Lab** - Rəqəmsal məhsullar yaradırıq 🚀
