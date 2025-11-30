import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    // Mensagem simples de boas-vindas
    return 'API de Cadastro de Clientes operando. Acesse /api/docs para a documentação Swagger.';
  }
}