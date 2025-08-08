const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <title>Maintenance</title>
            <style>
                body {
                    background-color: #f2f2f2;
                    font-family: Arial, sans-serif;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    margin: 0;
                }

                .message-box {
                    background-color: white;
                    padding: 30px 50px;
                    border-radius: 15px;
                    text-align: center;
                    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
                }

                .message-box h1 {
                    color: red;
                    font-size: 30px;
                    margin-bottom: 10px;
                }

                .message-box p {
                    color: black;
                    font-size: 18px;
                    margin: 0;
                }
            </style>
        </head>
        <body>
            <div class="message-box">
                <h1>Server Under Maintenance</h1>
                <p>We are currently performing scheduled maintenance.<br>Please check back later. Thank you for your patience.</p>
            </div>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
