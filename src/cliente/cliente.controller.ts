import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  ParseIntPipe, // Opcional, mas mais seguro para validar o ID
} from '@nestjs/common';
import { ClienteService } from './cliente.service';
import { CreateClienteDto } from './dto/create-cliente.dto'; // Importar DTOs
import { UpdateClienteDto } from './dto/update-cliente.dto'; // Importar DTOs

@Controller('cliente')
export class ClienteController {
  // 1. Usa 'readonly'
  constructor(private readonly clienteService: ClienteService) {}

  @Get()
  listarClientes() {
    // Chamada padrão: findAll
    return this.clienteService.findAll(); 
  }

  @Get('/:id')
  // 2. O ParseIntPipe garante que o ID seja um número válido
  obterClientePorId(@Param('id', ParseIntPipe) id: number) { 
    // Chamada padrão: findOne
    return this.clienteService.findOne(id); 
  }

  @Post()
  // 3. Usa o DTO para o corpo da requisição
  criarCliente(@Body() createClienteDto: CreateClienteDto) { 
    // Chamada padrão: create
    return this.clienteService.create(createClienteDto); 
  }

  @Put('/:id')
  // 2. Usa DTO e Pipe
  atualizarCliente(
    @Param('id', ParseIntPipe) id: number, 
    @Body() updateClienteDto: UpdateClienteDto,
  ) {
    // Chamada padrão: update
    return this.clienteService.update(id, updateClienteDto); 
  }

  @Delete('/:id')
  // 2. Usa Pipe
  removerCliente(@Param('id', ParseIntPipe) id: number) { 
    // Chamada padrão: remove
    return this.clienteService.remove(id);
  }
}