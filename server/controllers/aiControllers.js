import OpenAI from "openai";
import sql from "../configs/db.js";
import { clerkClient } from "@clerk/express";
import axios from "axios";

const AI = new OpenAI({
    apiKey: process.env.GEMINI_API_KEY,
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/"
});


export const generateArticle = async (req, res, next) => {
    try {
        const { userId } = await req.auth()
        const { prompt, length } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;

        if (!plan !== 'Premium' && free_usage >= 10) {
            return res.json({ success: false, message: "You have exhausted your free usage. Please upgrade to Premium plan." })
        }


        const response = await AI.chat.completions.create({
            model: "gemini-2.0-flash",
            messages: [
                {
                    role: "user",
                    content: prompt,
                },
            ],
            temperature: 0.7,
            max_tokens: length,
        });

        const content = response.choices[0].message
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content},'articles')`

        if (plan !== 'Premium') {
            await clerkClient.users.updateUserMetadata(userId, {
                privateMetadata: {
                    free_usage: free_usage + 1
                }
            })
        }
        res.json({ success: true, content })

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })

    }
}





export const generateBlogTitle = async (req, res, next) => {
    try {
        const { userId } = await req.auth()
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;

        if (!plan !== 'Premium' && free_usage >= 10) {
            return res.json({ success: false, message: "You have exhausted your free usage. Please upgrade to Premium plan." })
        }


        const response = await AI.chat.completions.create({
            model: "gemini-2.0-flash",
            messages: [
                {
                    role: "user",
                    content: prompt,
                },
            ],
            temperature: 0.7,
            max_tokens: 100,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content},'blog-titles')`

        if (plan !== 'Premium') {
            await clerkClient.users.updateUserMetadata(userId, {
                privateMetadata: {
                    free_usage: free_usage + 1
                }
            })
        }
        res.json({ success: true, content })

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })

    }
}


export const generateImages = async (req, res, next) => {
    try {
        const { userId } = await req.auth()
        const { prompt, publish } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;

        if (!plan !== 'Premium' && free_usage >= 10) {
            return res.json({ success: false, message: "You have exhausted your free usage. Please upgrade to Premium plan." })
        }


        const formData = new FormData()
        form.append('prompt', prompt)

        await axios.post(`https://clipdrop-api.co/text-to-image/v1`, formData, {
            headers: {
                'x-api-key': YOUR_API_KEY,
                responseType: 'arraybuffer'
            },

        })

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content},'blog-titles')`

        if (plan !== 'Premium') {
            await clerkClient.users.updateUserMetadata(userId, {
                privateMetadata: {
                    free_usage: free_usage + 1
                }
            })
        }
        res.json({ success: true, content })

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })

    }
}