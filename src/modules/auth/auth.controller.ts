import { Body, Controller, Get, Post, Req, Res } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { AuthService } from './auth.service';
import { ConfigService } from '@nestjs/config';
import { Public } from 'src/common/decorators/public';
import { Response, Request } from 'express';

@Controller('/auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService,
  ) {}

  @Public()
  @Post('/login')
  async login(@Body() dto: LoginDto, @Res() res: Response) {
    const [refreshToken, accessToken] = await this.authService.login(dto);
    res.cookie('refresh_token', refreshToken, {
      httpOnly: true,
      path: '/auth',
      secure: true,
      sameSite: 'strict',
      maxAge: this.configService.get<number>('jwt.refreshTtl')! / 1000,
    });
    return res.send({ accessToken });
  }

  @Public()
  @Get('/refresh')
  async refresh(@Req() req: Request) {
    return await this.authService.refresh(
      req.cookies.refresh_token as string | undefined,
    );
  }
}
