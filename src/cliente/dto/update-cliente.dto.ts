import { ApiProperty } from '@nestjs/swagger';

export class UpdateClienteDto {
  @ApiProperty({ description: 'Novo endereço de e-mail do cliente', example: 'novo.email@exemplo.com' })
  email: string;

  @ApiProperty({ description: 'Novo número de telefone do cliente', example: '31123456789' })
  telefone: string;
}