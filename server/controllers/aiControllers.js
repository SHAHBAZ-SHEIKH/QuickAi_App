import OpenAI from "openai";
import sql from "../configs/db.js";
import { clerkClient } from "@clerk/express";
import axios from "axios";
import {v2 as cloudinary} from 'cloudinary';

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
        const plan = "premium" //req.plan;
        console.log("Plan====>",plan);
        console.log("Prompt====>",prompt);
        

        if (plan !== 'premium' ) {
            return res.json({ success: false, message: "Please upgrade to Premium plan." })
        }


        const formData = new FormData()
        formData.append('prompt', prompt)

        console.log(process.env.CLIPDROP_API_KEY)

       const {data} =  await axios.post(`https://clipdrop-api.co/text-to-image/v1`, formData, {
            headers: {
                'x-api-key': process.env.CLIPDROP_API_KEY,
                responseType: 'arraybuffer',
                
            },

        })

        const base64Image = `data:image/png;base64,${Buffer.from(data, 'binary').toString('base64')}`

        const {secure_url} =  await cloudinary.uploader.upload(base64Image)
        

        await sql`INSERT INTO creations (user_id, prompt, content, type,publish) VALUES (${userId}, ${prompt}, ${secure_url},'Images',${publish ?? false})`

        // if (plan !== 'Premium') {
        //     await clerkClient.users.updateUserMetadata(userId, {
        //         privateMetadata: {
        //             free_usage: free_usage + 1
        //         }
        //     })
        // }
        res.json({ success: true, content:secure_url })

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })

    }
}