import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsEmail, IsNotEmpty, IsOptional } from 'class-validator';
import { IsAllowedEmail } from 'src/shared/decorator/is-allowed-email.decorator';

export class LoginDto {
  @ApiProperty({
    example: 'jose@gmail.com',
    description: 'Correo del usuario (Gmail, Hotmail, Outlook o Yahoo)',
  })
  @IsNotEmpty({ message: 'El email es requerido' })
  @IsEmail({}, { message: 'El email debe ser válido' })
  @IsAllowedEmail({ message: 'Dominio de correo no permitido' })
  email: string;

  @ApiProperty({
    example: 'Hola1234!',
    description: 'Contraseña (mínimo 8 caracteres y un número)',
    minLength: 8,
  })
  @IsNotEmpty({ message: 'La contraseña es requerida' })
  password: string;

  @ApiPropertyOptional({
    example: false,
    description: 'Indica si la sesión se inicia como cuenta temporal',
    default: false,
  })
  @IsOptional()
  @IsBoolean({ message: 'isTemp debe ser un valor booleano' })
  isTemp?: boolean;
}
