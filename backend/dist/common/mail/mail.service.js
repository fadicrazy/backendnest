"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var MailService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MailService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nodemailer = __importStar(require("nodemailer"));
let MailService = MailService_1 = class MailService {
    configService;
    transporter;
    logger = new common_1.Logger(MailService_1.name);
    constructor(configService) {
        this.configService = configService;
        this.transporter = nodemailer.createTransport({
            host: this.configService.get('MAIL_HOST'),
            port: this.configService.get('MAIL_PORT'),
            secure: false,
            auth: {
                user: this.configService.get('MAIL_USER'),
                pass: this.configService.get('MAIL_PASS'),
            },
        });
    }
    async sendOTP(email, otp, name) {
        const devMode = this.configService.get('DEV_MODE') === 'true';
        if (devMode) {
            this.logger.log(`📧 OTP for ${email}: ${otp}`);
            return;
        }
        const mailOptions = {
            from: this.configService.get('MAIL_FROM'),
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
};
exports.MailService = MailService;
exports.MailService = MailService = MailService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], MailService);
//# sourceMappingURL=mail.service.js.map