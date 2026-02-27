# Made Easy - CV Builder Platform 🚀

A modern, AI-powered CV/Resume builder platform with professional templates, real-time preview, and Paystack payment integration.

![Made Easy](./public/made-easy-logo.png)

## ✨ Features

### 🎨 Professional Templates
- 7 industry-specific CV templates
- Modern, Classic, Creative, and Minimal layouts
- Customizable colors and fonts
- ATS-friendly designs

### 🤖 AI-Powered Optimization
- Google Gemini AI integration
- Intelligent content suggestions
- ATS score calculation
- Industry-specific recommendations
- Template and design suggestions

### 📝 CV Builder
- Real-time preview
- Section-based editing
- Drag-and-drop interface
- Auto-save functionality
- PDF export

### 💳 Payment Integration
- Paystack payment gateway
- GHS currency support
- Secure transactions
- Instant access after payment

### 👤 User Management
- Secure authentication (JWT)
- Role-based access control
- User dashboard
- Resume management

### 🛡️ Admin Dashboard
- User management
- Template management
- Analytics & statistics
- Content moderation

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

### Backend
- **Next.js API Routes** - Serverless functions
- **Prisma** - ORM
- **SQLite** - Database (dev), PostgreSQL (production)
- **JWT** - Authentication
- **bcrypt** - Password hashing

### Integrations
- **Google Gemini AI** - CV optimization
- **Paystack** - Payment processing
- **Cloudinary** - File storage
- **@react-pdf/renderer** - PDF generation

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Setup

1. **Clone the repository**
```bash
git clone https://github.com/kaypo121/Made-easy.git
cd Made-easy
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
```

Edit `.env.local` with your credentials:
```env
DATABASE_URL="file:./dev.db"
JWT_SECRET=your-secret-key
PAYSTACK_PUBLIC_KEY=pk_test_xxx
PAYSTACK_SECRET_KEY=sk_test_xxx
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
GEMINI_API_KEY=your-gemini-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

4. **Set up database**
```bash
npx prisma generate
npx prisma db push
npm run seed
```

5. **Run development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms
- Railway
- Render
- Netlify
- AWS/Azure/GCP

## 📁 Project Structure

```
made-easy/
├── prisma/
│   ├── schema.prisma      # Database schema
│   └── seed.ts            # Seed data
├── public/                # Static assets
├── src/
│   ├── app/              # Next.js app router
│   │   ├── api/          # API routes
│   │   ├── admin/        # Admin pages
│   │   ├── cv-builder/   # CV builder
│   │   ├── dashboard/    # User dashboard
│   │   └── ...
│   ├── components/       # React components
│   └── lib/              # Utilities
│       ├── auth.ts       # Authentication
│       ├── gemini.ts     # AI integration
│       ├── paystack.ts   # Payment
│       └── prisma.ts     # Database client
├── .env.example          # Environment template
├── package.json
└── README.md
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### Resumes
- `GET /api/resumes` - List user resumes
- `POST /api/resumes` - Create resume
- `GET /api/resumes/[id]` - Get resume
- `PUT /api/resumes/[id]` - Update resume
- `DELETE /api/resumes/[id]` - Delete resume

### AI
- `POST /api/ai/analyze` - Analyze CV
- `POST /api/ai/generate` - Generate content

### Templates
- `GET /api/templates` - List templates

## 🎯 Features Roadmap

- [x] User authentication
- [x] CV builder with templates
- [x] AI-powered suggestions
- [x] PDF export
- [x] Payment integration
- [x] Admin dashboard
- [ ] Email notifications
- [ ] Social media sharing
- [ ] Cover letter builder
- [ ] LinkedIn import
- [ ] Multi-language support
- [ ] Mobile app

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👨‍💻 Author

**Made Easy Team**
- GitHub: [@kaypo121](https://github.com/kaypo121)

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Google for Gemini AI
- Paystack for payment infrastructure
- All open-source contributors

## 📞 Support

For support, email support@madeeasy.com or open an issue on GitHub.

## 🔒 Security

If you discover a security vulnerability, please email security@madeeasy.com instead of using the issue tracker.

---

Made with ❤️ in Ghana 🇬🇭
