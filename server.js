const express = require("express");
const nodemailer = require("nodemailer");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
        user: "jubair_chk@gmail.com",
        pass: "APPPASS_jubair-chk"
    }
});

app.post("/send-mail", async (req, res) => {

    const name = req.body.name;
    const email = req.body.email;
    const position = req.body.position;
    const status = req.body.status;

    if (!name || !email || !position || !status) {
        return res.json({ ok: false, msg: "Please fill all fields" });
    }

    let emailBody = "";

    if (status === "Selected") {
        emailBody =
            "Dear " + name + ",\n\n" +
            "We are pleased to inform you that you have been selected for the position of " + position + ".\n\n" +
            "Please reply to this email to confirm your acceptance.\n\n" +
            "Best regards,\nHR Team";
    } else {
        emailBody =
            "Dear " + name + ",\n\n" +
            "Thank you for applying for the position of " + position + ".\n\n" +
            "We regret to inform you that we have decided to move forward with other candidates.\n\n" +
            "Best regards,\nHR Team";
    }

    try {
        await transporter.sendMail({
            from: "jubair_chk@gmail.com",
            to: email,
            subject: "Application Status",
            text: emailBody
        });

        res.json({ ok: true, msg: "Email sent successfully" });

    } catch (error) {
        console.log("Mail error:", error);
        res.json({ ok: false, msg: "Email sending failed" });
    }

});

app.listen(3000, function () {
    console.log("Server running on port 3000");
});