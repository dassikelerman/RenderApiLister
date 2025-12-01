// ייבוא הספריות
require('dotenv').config(); // טוען את RENDER_API_KEY מתוך קובץ .env
const express = require('express');
const fetch = require('node-fetch'); // משמש לביצוע בקשות HTTP

// הגדרות בסיסיות
const app = express();
// Render משתמש במשתנה הסביבה PORT
const PORT = process.env.PORT || 8080; 
// שואב את המפתח הסודי מקובץ .env
const RENDER_API_KEY = process.env.RENDER_API_KEY; 

// Endpoint: מחזיר את רשימת השירותים ב-Render
app.get('/api/services', async (req, res) => {
    // בדיקה: ודא שהמפתח קיים
    if (!RENDER_API_KEY) {
        return res.status(500).json({ error: "RENDER_API_KEY is not set. Check your .env file." });
    }

    // ה-URL הרשמי של Render API כדי לקבל שירותים
    const apiUrl = 'https://api.render.com/v1/services';
    
    try {
        const response = await fetch(apiUrl, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                // שימוש במפתח הסודי בפורמט Bearer Token לאימות
                'Authorization': `Bearer ${RENDER_API_KEY}` 
            }
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Render API failed with status ${response.status}: ${errorText}`);
        }

        const services = await response.json();
        
        // החזרת הנתונים שקיבלנו מה-API
        res.json(services);
        
    } catch (error) {
        console.error("Error fetching services:", error.message);
        res.status(500).json({ error: "Failed to fetch services. Check API Key validity and permissions." });
    }
});

// הפעלת השרת
app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});