import { ApiProperty } from '@nestjs/swagger';

export class CreateClienteDto {
  @ApiProperty({ description: 'Nome completo do cliente', example: 'Maria da Silva' })
  nome: string;

  @ApiProperty({ description: 'Endereço de e-mail do cliente', example: 'maria.silva@exemplo.com' })
  email: string;

  @ApiProperty({ description: 'Número de telefone do cliente', example: '31987654321' })
  telefone: string;
}