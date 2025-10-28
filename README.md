# CraftIQ - AI-Powered Content Creation Platform

[![Live Demo](https://img.shields.io/badge/Live%20Demo-https%3A%2F%2Fcraft--iq--bice.vercel.app%2F-blue)](https://craft-iq-bice.vercel.app/)

CraftIQ is a comprehensive AI-powered platform designed to revolutionize content creation workflows. Built with modern web technologies, it offers a suite of powerful AI tools that enable users to generate high-quality articles, images, blog titles, and more, all through an intuitive and responsive web interface.

## 🚀 Features

### AI Tools

- **AI Article Writer**: Generate high-quality, engaging articles on any topic with advanced AI technology
- **Blog Title Generator**: Create catchy and SEO-optimized blog titles for your content
- **AI Image Generation**: Create stunning visuals and artwork using cutting-edge AI models
- **Background Removal**: Effortlessly remove backgrounds from images with precision
- **Object Removal**: Remove unwanted objects from images seamlessly
- **Resume Reviewer**: Get AI-powered feedback to improve your resume and job prospects

### User Dashboard

- **Creation Analytics**: Track your content creation statistics with interactive charts
- **Recent Creations**: View and manage all your generated content in one place
- **Plan Management**: Access premium features with subscription-based plans
- **Community Features**: Share and discover content created by other users

### User Experience

- **Modern UI/UX**: Clean, responsive design with smooth animations
- **Dark/Light Theme**: Customizable theme support with context-based theming
- **Authentication**: Secure user authentication powered by Clerk
- **Real-time Feedback**: Toast notifications and loading states for better UX
- **Desktop App**: Native desktop application support using Electron.js

## 🛠️ Tech Stack

### Frontend (craftiq-client)

- **React 19** - Modern React with concurrent features
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library for smooth transitions
- **React Router** - Client-side routing
- **Clerk** - Authentication and user management
- **Axios** - HTTP client for API requests
- **React Hot Toast** - Notification system
- **Recharts** - Data visualization library
- **Lucide React** - Modern icon library

### Backend (server)

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework for Node.js
- **OpenAI API** - AI content generation
- **Cloudinary** - Image storage and processing
- **Clerk Express** - Server-side authentication
- **Multer** - File upload handling
- **PDF-parse** - PDF processing for resume reviews
- **Neon Database** - Serverless PostgreSQL database
- **CORS** - Cross-origin resource sharing

### Desktop App

- **Electron.js** - Cross-platform desktop app framework
- **Electron Builder** - Application packaging and distribution

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- Node.js (v16 or higher)
- npm or yarn package manager
- Git

## 🔧 Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/upma-dev/craft_iq.git
   cd craft_iq
   ```

2. **Install root dependencies**

   ```bash
   npm install
   ```

3. **Set up the client**

   ```bash
   cd craftiq-client
   npm install
   ```

4. **Set up the server**
   ```bash
   cd ../server
   npm install
   ```

## ⚙️ Configuration

### Environment Variables

Create `.env` files in both `craftiq-client` and `server` directories.

#### Client (.env)

```env
VITE_BASE_URL=http://localhost:3000
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
```

#### Server (.env)

```env
PORT=3000
CLERK_SECRET_KEY=your_clerk_secret_key
OPENAI_API_KEY=your_openai_api_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
DATABASE_URL=your_neon_database_url
```

## 🚀 Running the Application

### Web Version

1. **Start the server**

   ```bash
   cd server
   npm run server
   ```

2. **Start the client** (in a new terminal)

   ```bash
   cd craftiq-client
   npm run dev
   ```

3. **Open your browser**
   Navigate to `http://localhost:5173` (Vite default port)

### Desktop Version

1. **Build the application**

   ```bash
   npm run build
   ```

2. **Run the desktop app**

   ```bash
   npm run electron
   ```

## 🖥️ Building Desktop Installers

Build native installers for your platform:

```bash
# Windows
npm run build-electron-win

# macOS
npm run build-electron-mac

# Linux
npm run build-electron-linux

# All platforms
npm run dist
```

Built installers will be available in the `dist-electron/` directory.

## 📖 Usage

### For Users

1. **Sign Up/Login**: Create an account or sign in using Clerk authentication
2. **Explore Tools**: Browse available AI tools on the home page
3. **Create Content**: Use any of the AI tools to generate content
4. **View Dashboard**: Monitor your creations and usage statistics
5. **Manage Account**: Update profile and subscription plans

### For Developers

- **API Integration**: Use the RESTful API endpoints for custom integrations
- **Component Library**: Reuse React components for similar projects
- **Theme System**: Implement the custom theme context in other applications

## 🔌 API Endpoints

### Authentication Required Endpoints

All `/api/*` endpoints require authentication via Bearer token.

#### AI Routes (`/api/ai`)

- `POST /generate-article` - Generate AI articles
- `POST /generate-blog-title` - Create blog titles
- `POST /generate-image` - Generate AI images
- `POST /remove-background` - Remove image backgrounds
- `POST /remove-object` - Remove objects from images
- `POST /review-resume` - Review and analyze resumes

#### User Routes (`/api/user`)

- `GET /get-user-creations` - Retrieve user's content creations
- `POST /save-creation` - Save new content creation
- `PUT /update-creation/:id` - Update existing creation
- `DELETE /delete-creation/:id` - Delete a creation

## 🏗️ Project Structure

```
craftiq/
├── craftiq-client/          # React frontend
│   ├── public/             # Static assets
│   ├── src/
│   │   ├── assets/         # Images and icons
│   │   ├── components/     # Reusable React components
│   │   ├── context/        # React context providers
│   │   ├── pages/          # Page components
│   │   └── ...
│   ├── package.json
│   └── vite.config.js
├── server/                 # Express backend
│   ├── configs/            # Configuration files
│   ├── controllers/        # Route controllers
│   ├── middlewares/        # Custom middlewares
│   ├── routes/             # API routes
│   ├── server.js           # Main server file
│   └── package.json
├── electron/               # Electron desktop app files
│   ├── main.js            # Main Electron process
│   ├── preload.js         # Preload script for security
│   └── window-controls.jsx # Custom window controls
├── package.json            # Root package.json with Electron config
└── README.md
```

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow ESLint configuration for code quality
- Write meaningful commit messages
- Test your changes thoroughly
- Update documentation as needed

## 📄 License

This project is licensed under the ISC License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **OpenAI** for providing powerful AI models
- **Clerk** for seamless authentication
- **Cloudinary** for image processing capabilities
- **Vite** for fast development experience
- **Tailwind CSS** for utility-first styling
- **Electron** for enabling desktop app functionality

## 📞 Support

If you have any questions or need help, please:

- Open an issue on GitHub
- Contact the development team
- Check the documentation for common solutions

---

# **CraftIQ** - Empowering creators with the power of AI ✨
