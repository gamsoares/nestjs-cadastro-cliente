
//import { Module } from '@nestjs/common';

//@Module ({
   // imports: [], // adiciona modulos de terceiros
    
//})

//export class AppModule {}

import { Module } from '@nestjs/common';
import {AppController} from './app.controller'
import { AppService } from './app.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { ClienteModule } from './cliente/cliente.module'; 

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'postgres', //postgres
      host: 'localhost', 
      port: 5432, // Porta 
      username: 'postgres', 
      password: '162162Gm$23*', 
      database: 'cadastro_cliente', //  DB 
      autoLoadModels: true,
      synchronize: false, // Isso criará as tabelas automaticamente.
    }),
    ClienteModule, 
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}