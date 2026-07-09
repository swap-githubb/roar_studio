const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: ['http://localhost:5173'],
  methods: ['GET', 'POST'],
  credentials: true
}));
app.use(express.json());

// In-memory storage for contact submissions (replace with DB in production)
const contactSubmissions = [];

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    // Validation
    if (!name || !name.trim()) {
      return res.status(400).json({ 
        success: false, 
        message: 'Name is required.' 
      });
    }

    if (!phone || !phone.trim()) {
      return res.status(400).json({ 
        success: false, 
        message: 'Phone number is required.' 
      });
    }

    // Phone validation (basic - at least 10 digits)
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide a valid phone number (at least 10 digits).' 
      });
    }

    // Email is optional, but if provided it must be valid
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && email.trim() && !emailRegex.test(email.trim())) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide a valid email address.' 
      });
    }

    // Store submission
    const submission = {
      id: Date.now(),
      name: name.trim(),
      email: email ? email.trim() : '',
      phone: phone.trim(),
      submittedAt: new Date().toISOString()
    };

    contactSubmissions.push(submission);
    
    console.log(`📩 New contact submission from: ${submission.name} (${submission.email || 'No email provided'})`);

    // --- NODEMAILER SMTP INTEGRATION ---
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: process.env.SMTP_PORT || 587,
          secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });

        // 1. Email to the admin
        const adminMailOptions = {
          from: process.env.SMTP_FROM || process.env.SMTP_USER,
          to: process.env.RECEIVER_EMAIL || process.env.SMTP_USER,
          subject: `New Contact Form Submission: ${submission.name}`,
          text: `You have received a new message from the Roar Digital Co. website.\n\nName: ${submission.name}\nEmail: ${submission.email || 'Not provided'}\nPhone: ${submission.phone}\n\nGet ready to ROAR!`,
          html: `<div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #1B2A4A;">New Contact Request 🦁</h2>
            <p>You have received a new message from the Roar Digital Co. website.</p>
            <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
              <tr><td style="padding: 10px; border: 1px solid #ddd; background-color: #f9f9f9;"><strong>Name</strong></td><td style="padding: 10px; border: 1px solid #ddd;">${submission.name}</td></tr>
              <tr><td style="padding: 10px; border: 1px solid #ddd; background-color: #f9f9f9;"><strong>Email</strong></td><td style="padding: 10px; border: 1px solid #ddd;">${submission.email || 'Not provided'}</td></tr>
              <tr><td style="padding: 10px; border: 1px solid #ddd; background-color: #f9f9f9;"><strong>Phone</strong></td><td style="padding: 10px; border: 1px solid #ddd;">${submission.phone}</td></tr>
            </table>
          </div>`,
        };

        await transporter.sendMail(adminMailOptions);
        console.log('✅ Admin email notification sent successfully!');

        // 2. Auto-responder email to the user (only if they provided an email)
        if (submission.email) {
          const userMailOptions = {
            from: process.env.SMTP_FROM || process.env.SMTP_USER,
            to: submission.email,
            subject: `We hear you, ${submission.name}! Get ready to ROAR! 🦁`,
            text: `Hi ${submission.name},\n\nYour details have been successfully received by the Roar Digital Co. team.\n\nWe're thrilled you reached out! Our team is already reviewing your details and we will be in touch with you shortly to discuss how we can amplify your brand's voice.\n\nStay awesome,\nRoar Digital Co. Team`,
            html: `<div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #E8ECF1; border-radius: 12px; background-color: #ffffff;">
              <h2 style="color: #C8956C; font-size: 24px;">We hear you, ${submission.name}! 🦁</h2>
              <p style="color: #1B2A4A; font-size: 16px; line-height: 1.6;">Your details have been successfully received by the Roar Digital Co. team.</p>
              <p style="color: #1B2A4A; font-size: 16px; line-height: 1.6;">We're thrilled you reached out! Our team of experts is already reviewing your details. We will be in touch with you very shortly to discuss how we can amplify your brand's voice and drive real results.</p>
              <p style="color: #1B2A4A; font-size: 15px; margin-top: 30px;">
                Stay awesome,<br>
                <strong>Roar Digital Co. Team</strong><br>
              </p>
            </div>`
          };

          await transporter.sendMail(userMailOptions);
          console.log('✅ User auto-responder email sent successfully!');
        } else {
          console.log('ℹ️ No email provided by user. Skipping auto-responder.');
        }
      } catch (emailError) {
        console.error('❌ Failed to send email notification:', emailError);
        // We still return 200 OK to the user even if email fails, because we saved the submission
      }
    } else {
      console.log('⚠️ SMTP credentials not configured. Skipping email notification.');
    }

    res.status(200).json({ 
      success: true, 
      message: 'Thank you! We\'ll get back to you within 24 hours. Get ready to ROAR! 🦁' 
    });

  } catch (error) {
    console.error('Error processing contact form:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Something went wrong. Please try again later.' 
    });
  }
});

// Get all submissions (admin endpoint - protect in production)
app.get('/api/contacts', (req, res) => {
  res.json({ 
    success: true, 
    count: contactSubmissions.length,
    data: contactSubmissions 
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Roar Digital Co. API is running! 🦁' });
});

if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`\n🦁 Roar Digital Co. Server is running on port ${PORT}`);
    console.log(`   Health check: http://localhost:${PORT}/api/health\n`);
  });
}

module.exports = app;
