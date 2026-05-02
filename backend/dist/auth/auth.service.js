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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const bcrypt = __importStar(require("bcrypt"));
const users_service_1 = require("../users/users.service");
const mail_service_1 = require("../common/mail/mail.service");
let AuthService = class AuthService {
    usersService;
    jwtService;
    configService;
    mailService;
    constructor(usersService, jwtService, configService, mailService) {
        this.usersService = usersService;
        this.jwtService = jwtService;
        this.configService = configService;
        this.mailService = mailService;
    }
    generateOTP() {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }
    async signup(dto) {
        const existing = await this.usersService.findByEmail(dto.email);
        if (existing) {
            throw new common_1.ConflictException('Email already registered');
        }
        const hashedPassword = await bcrypt.hash(dto.password, 12);
        const otp = this.generateOTP();
        const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);
        const user = await this.usersService.create({
            name: dto.name,
            email: dto.email,
            password: hashedPassword,
            otp,
            otpExpiry,
            isVerified: false,
        });
        await this.mailService.sendOTP(dto.email, otp, dto.name);
        return {
            success: true,
            message: 'Account created! Check your email (or console in dev mode) for OTP.',
            email: user.email,
        };
    }
    async verifyOtp(dto) {
        const user = await this.usersService.findByEmail(dto.email, true);
        if (!user)
            throw new common_1.BadRequestException('User not found');
        if (user.isVerified)
            throw new common_1.BadRequestException('Account already verified');
        if (!user.otp || user.otp !== dto.otp) {
            throw new common_1.BadRequestException('Invalid OTP');
        }
        if (new Date() > user.otpExpiry) {
            throw new common_1.BadRequestException('OTP expired. Please request a new one.');
        }
        await this.usersService.updateById(user._id.toString(), {
            isVerified: true,
            otp: null,
            otpExpiry: null,
        });
        const token = this.issueToken(user);
        return {
            success: true,
            message: 'Account verified successfully!',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        };
    }
    async login(dto) {
        const user = await this.usersService.findByEmail(dto.email, true);
        if (!user)
            throw new common_1.UnauthorizedException('Invalid credentials');
        if (!user.isVerified) {
            throw new common_1.UnauthorizedException('Please verify your email first');
        }
        const passwordMatch = await bcrypt.compare(dto.password, user.password);
        if (!passwordMatch)
            throw new common_1.UnauthorizedException('Invalid credentials');
        const token = this.issueToken(user);
        return {
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                wishlist: user.wishlist,
            },
        };
    }
    async resendOtp(email) {
        const user = await this.usersService.findByEmail(email, true);
        if (!user)
            throw new common_1.BadRequestException('User not found');
        if (user.isVerified)
            throw new common_1.BadRequestException('Account already verified');
        const otp = this.generateOTP();
        const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);
        await this.usersService.updateById(user._id.toString(), { otp, otpExpiry });
        await this.mailService.sendOTP(email, otp, user.name);
        return { success: true, message: 'OTP resent successfully' };
    }
    issueToken(user) {
        const payload = {
            sub: user._id,
            email: user.email,
            role: user.role,
            name: user.name,
        };
        return this.jwtService.sign(payload);
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        jwt_1.JwtService,
        config_1.ConfigService,
        mail_service_1.MailService])
], AuthService);
//# sourceMappingURL=auth.service.js.map