import express from "express";
import { auth } from "../middleware/auth.js";;
import { generateArticle, generateBlogTitle, generateImages } from "../controllers/aiControllers.js";   

const aiRoute = express.Router();
aiRoute.use('/generate-article',auth,generateArticle)
aiRoute.use('/generate-blog-title',auth,generateBlogTitle)
aiRoute.use('/generate-image',auth,generateImages)

export default aiRoute;