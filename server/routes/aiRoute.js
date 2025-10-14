import express from "express";
import { auth } from "../middleware/auth.js";;
import { generateArticle } from "../controllers/aiControllers.js";   

const aiRoute = express.Router();
aiRoute.use('/generate-article',auth,generateArticle)

export default aiRoute;