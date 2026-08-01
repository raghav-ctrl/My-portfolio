import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const requestLog = new Map();

export const runtime = 'nodejs';

function getClientId(request) {
    const forwardedFor = request.headers.get('x-forwarded-for');

    if (forwardedFor) {
        return forwardedFor.split(',')[0].trim();
    }

    return request.headers.get('x-real-ip') || 'local';
}

function isRateLimited(clientId) {
    const now = Date.now();
    const recentRequests = (requestLog.get(clientId) || []).filter(
        (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
    );

    requestLog.set(clientId, recentRequests);

    if (recentRequests.length >= RATE_LIMIT_MAX_REQUESTS) {
        return true;
    }

    recentRequests.push(now);
    requestLog.set(clientId, recentRequests);

    return false;
}

function validateSubmission(submission) {
    const errors = {};

    if (submission.name.length < 2 || submission.name.length > 80) {
        errors.name = 'Name should be between 2 and 80 characters.';
    }

    if (!EMAIL_PATTERN.test(submission.email)) {
        errors.email = 'Enter a valid email address.';
    }

    if (submission.company.length > 120) {
        errors.company = 'Company name is too long.';
    }

    if (submission.message.length < 20 || submission.message.length > 2000) {
        errors.message = 'Message should be between 20 and 2000 characters.';
    }

    return errors;
}

function escapeHtml(value) {
    return value
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

function getMailConfig() {
    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT || 587);
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const to = process.env.CONTACT_TO_EMAIL || user;
    const from = process.env.CONTACT_FROM_EMAIL || user;

    if (!host || !user || !pass || !to || !from) {
        return null;
    }

    return {
        host,
        port: Number.isFinite(port) ? port : 587,
        secure:
            process.env.SMTP_SECURE === 'true' ||
            Number(process.env.SMTP_PORT) === 465,
        auth: {
            user,
            pass,
        },
        to,
        from,
    };
}

async function sendContactEmail(submission) {
    const mailConfig = getMailConfig();

    if (!mailConfig) {
        console.info(
            '[contact] SMTP is not configured. Captured submission:',
            submission,
        );

        return false;
    }

    const transporter = nodemailer.createTransport({
        host: mailConfig.host,
        port: mailConfig.port,
        secure: mailConfig.secure,
        auth: mailConfig.auth,
    });
    const subjectPrefix = process.env.CONTACT_SUBJECT_PREFIX || '[Portfolio]';
    const companyLine = submission.company || 'Not provided';
    const htmlMessage = escapeHtml(submission.message).replaceAll(
        '\n',
        '<br />',
    );

    await transporter.sendMail({
        from: `"Portfolio Contact" <${mailConfig.from}>`,
        to: mailConfig.to,
        replyTo: submission.email,
        subject: `${subjectPrefix} New message from ${submission.name}`,
        text: [
            `Name: ${submission.name}`,
            `Email: ${submission.email}`,
            `Company: ${companyLine}`,
            '',
            submission.message,
        ].join('\n'),
        html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
                <h2 style="margin-bottom: 16px;">New portfolio contact message</h2>
                <p><strong>Name:</strong> ${escapeHtml(submission.name)}</p>
                <p><strong>Email:</strong> ${escapeHtml(submission.email)}</p>
                <p><strong>Company:</strong> ${escapeHtml(companyLine)}</p>
                <p><strong>Message:</strong></p>
                <p>${htmlMessage}</p>
            </div>
        `,
    });

    return true;
}

export async function POST(request) {
    const clientId = getClientId(request);

    if (isRateLimited(clientId)) {
        return NextResponse.json(
            {
                ok: false,
                message:
                    'Too many messages from this network. Please wait a few minutes and try again.',
            },
            { status: 429 },
        );
    }

    let payload;

    try {
        payload = await request.json();
    } catch {
        return NextResponse.json(
            {
                ok: false,
                message: 'Invalid request body.',
            },
            { status: 400 },
        );
    }

    const submission = {
        name: String(payload?.name || '').trim(),
        email: String(payload?.email || '').trim(),
        company: String(payload?.company || '').trim(),
        message: String(payload?.message || '').trim(),
        website: String(payload?.website || '').trim(),
    };

    if (submission.website) {
        return NextResponse.json({
            ok: true,
            message: 'Thanks for reaching out.',
        });
    }

    const errors = validateSubmission(submission);

    if (Object.keys(errors).length > 0) {
        return NextResponse.json(
            {
                ok: false,
                message: 'Please fix the highlighted fields.',
                errors,
            },
            { status: 400 },
        );
    }

    try {
        const delivered = await sendContactEmail({
            name: submission.name,
            email: submission.email,
            company: submission.company,
            message: submission.message,
        });

        return NextResponse.json(
            {
                ok: true,
                delivered,
                message: delivered
                    ? 'Thanks, your message has been sent.'
                    : 'The form backend is live, but SMTP mail is not configured yet. Add your SMTP env vars to start receiving messages.',
            },
            { status: delivered ? 200 : 202 },
        );
    } catch (error) {
        console.error('[contact] Failed to process contact submission:', error);

        return NextResponse.json(
            {
                ok: false,
                message:
                    'The message passed validation, but delivery failed. Please try again or email directly.',
            },
            { status: 502 },
        );
    }
}
