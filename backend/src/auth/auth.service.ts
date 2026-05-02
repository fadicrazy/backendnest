import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { MailService } from '../common/mail/mail.service';
import { SignupDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private configService: ConfigService,
    private mailService: MailService,
  ) {}

  // Generate 6-digit OTP
  private generateOTP(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  async signup(dto: SignupDto) {
    // Check if email already exists
    const existing = await this.usersService.findByEmail(dto.email);
    if (existing) {
      throw new ConflictException('Email already registered');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(dto.password, 12);

    // Generate OTP
    const otp = this.generateOTP();
    const otpExpiry = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    // Create user (unverified)
    const user = await this.usersService.create({
      name: dto.name,
      email: dto.email,
      password: hashedPassword,
      otp,
      otpExpiry,
      isVerified: false,
    });

    // Send OTP email
    await this.mailService.sendOTP(dto.email, otp, dto.name);

    return {
      success: true,
      message: 'Account created! Check your email (or console in dev mode) for OTP.',
      email: user.email,
    };
  }

  async verifyOtp(dto: VerifyOtpDto) {
    const user = await this.usersService.findByEmail(dto.email, true);
    if (!user) throw new BadRequestException('User not found');
    if (user.isVerified) throw new BadRequestException('Account already verified');
    if (!user.otp || user.otp !== dto.otp) {
      throw new BadRequestException('Invalid OTP');
    }
    if (new Date() > user.otpExpiry) {
      throw new BadRequestException('OTP expired. Please request a new one.');
    }

    // Activate account
    await this.usersService.updateById(user._id.toString(), {
      isVerified: true,
      otp: null as any,
      otpExpiry: null as any,
    });

    // Issue JWT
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

  async login(dto: LoginDto) {
    const user = await this.usersService.findByEmail(dto.email, true);
    if (!user) throw new UnauthorizedException('Invalid credentials');
    if (!user.isVerified) {
      throw new UnauthorizedException('Please verify your email first');
    }

    const passwordMatch = await bcrypt.compare(dto.password, user.password);
    if (!passwordMatch) throw new UnauthorizedException('Invalid credentials');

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

  async resendOtp(email: string) {
    const user = await this.usersService.findByEmail(email, true);
    if (!user) throw new BadRequestException('User not found');
    if (user.isVerified) throw new BadRequestException('Account already verified');

    const otp = this.generateOTP();
    const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);

    await this.usersService.updateById(user._id.toString(), { otp, otpExpiry });
    await this.mailService.sendOTP(email, otp, user.name);

    return { success: true, message: 'OTP resent successfully' };
  }

  private issueToken(user: any) {
    const payload = {
      sub: user._id,
      email: user.email,
      role: user.role,
      name: user.name,
    };
    return this.jwtService.sign(payload);
  }
}
