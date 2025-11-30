import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Cliente } from './cliente.model';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';

@Injectable()
export class ClienteService {
  constructor(
    @InjectModel(Cliente)
    private clienteModel: typeof Cliente,
  ) {}

  // MÉTODO RENOMEADO: findAll
  async findAll(): Promise<Cliente[]> {
    return this.clienteModel.findAll();
  }

  // MÉTODO RENOMEADO: findOne
  async findOne(id: number): Promise<Cliente> {
    const cliente = await this.clienteModel.findByPk(id);
    if (!cliente) {
      throw new NotFoundException(`Cliente com ID ${id} não encontrado.`);
    }
    return cliente;
  }

  // MÉTODO RENOMEADO: create
  async create(createClienteDto: CreateClienteDto): Promise<Cliente> {
    return this.clienteModel.create({
      ...createClienteDto,
    });
  }

  // MÉTODO RENOMEADO: update
  async update(id: number, updateClienteDto: UpdateClienteDto): Promise<Cliente> {
    const cliente = await this.findOne(id);
    
    // Atualiza apenas os campos permitidos: email e telefone
    const { email, telefone } = updateClienteDto;
    cliente.email = email;
    cliente.telefone = telefone;

    return cliente.save();
  }

  // MÉTODO RENOMEADO: remove
  async remove(id: number): Promise<void> {
    const cliente = await this.findOne(id);
    await cliente.destroy();
  }
}