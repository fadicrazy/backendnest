import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private transporter: nodemailer.Transporter;
  private readonly logger = new Logger(MailService.name);

  constructor(private configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: this.configService.get<string>('MAIL_HOST'),
      port: this.configService.get<number>('MAIL_PORT'),
      secure: false,
      auth: {
        user: this.configService.get<string>('MAIL_USER'),
        pass: this.configService.get<string>('MAIL_PASS'),
      },
    });
  }

  async sendOTP(email: string, otp: string, name: string): Promise<void> {
    const devMode = this.configService.get<string>('DEV_MODE') === 'true';

    if (devMode) {
      // In development, just log the OTP
      this.logger.log(`📧 OTP for ${email}: ${otp}`);
      return;
    }

    const mailOptions = {
      from: this.configService.get<string>('MAIL_FROM'),
      to: email,
      subject: '🚗 DriveElite — Your Verification Code',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <style>
            body { font-family: 'Segoe UI', Arial, sans-serif; background: #0A0F1E; color: #ffffff; margin: 0; padding: 0; }
            .container { max-width: 600px; margin: 40px auto; background: #111827; border-radius: 16px; overflow: hidden; border: 1px solid rgba(59,130,246,0.3); }
            .header { background: linear-gradient(135deg, #1e40af, #3b82f6); padding: 40px; text-align: center; }
            .header h1 { margin: 0; font-size: 28px; font-weight: 700; letter-spacing: 2px; }
            .body { padding: 40px; text-align: center; }
            .body p { color: #9ca3af; font-size: 16px; line-height: 1.6; }
            .otp-box { background: rgba(59,130,246,0.1); border: 2px solid #3b82f6; border-radius: 12px; padding: 24px; margin: 32px 0; }
            .otp-code { font-size: 48px; font-weight: 900; letter-spacing: 16px; color: #3b82f6; }
            .expiry { color: #f59e0b; font-size: 14px; margin-top: 8px; }
            .footer { background: #0a0f1e; padding: 20px; text-align: center; color: #6b7280; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🚗 DRIVEELITE</h1>
              <p style="margin: 8px 0 0; color: rgba(255,255,255,0.8);">Premium Car Rental Platform</p>
            </div>
            <div class="body">
              <p>Hello <strong>${name}</strong>,</p>
              <p>Welcome to DriveElite! Please use the verification code below to activate your account.</p>
              <div class="otp-box">
                <div class="otp-code">${otp}</div>
                <div class="expiry">⏱ Expires in 5 minutes</div>
              </div>
              <p style="color: #ef4444; font-size: 13px;">If you didn't request this code, please ignore this email.</p>
            </div>
            <div class="footer">
              <p>© 2024 DriveElite. All rights reserved.</p>
              <p>Premium cars. Seamless experience.</p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    await this.transporter.sendMail(mailOptions);
    this.logger.log(`✅ OTP email sent to ${email}`);
  }
}
