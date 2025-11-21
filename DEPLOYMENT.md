# Deployment Guide

## Frontend Deployment (Vercel)

1. **Prepare for deployment:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy to Vercel:**
   - Install Vercel CLI: `npm i -g vercel`
   - Run: `vercel`
   - Follow the prompts
   - Set environment variables in Vercel dashboard

3. **Environment Variables:**
   - `REACT_APP_API_URL`: Your backend API URL

## Backend Deployment (Render)

1. **Prepare for deployment:**
   - Ensure all dependencies are in package.json
   - Set up MongoDB Atlas database

2. **Deploy to Render:**
   - Connect your GitHub repository
   - Create a new Web Service
   - Use the render.yaml configuration

3. **Environment Variables:**
   - `MONGODB_URI`: MongoDB Atlas connection string
   - `JWT_SECRET`: Strong secret key
   - `NODE_ENV`: production
   - `PORT`: 10000 (Render default)

## Database Setup (MongoDB Atlas)

1. Create a MongoDB Atlas account
2. Create a new cluster
3. Set up database user and network access
4. Get connection string and add to environment variables

## Post-Deployment

1. Update CORS settings in backend for production domain
2. Test all functionality
3. Set up monitoring and logging
4. Configure custom domain (optional)

## Environment Variables Summary

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/college-resource-hub
JWT_SECRET=your-super-secret-jwt-key
NODE_ENV=production
```

### Frontend (.env)
```
REACT_APP_API_URL=https://your-backend-url.render.com
```