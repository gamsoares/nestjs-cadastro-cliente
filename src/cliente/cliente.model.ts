import { Table, Column, Model, DataType } from 'sequelize-typescript';

@Table ({
  tableName: 'cliente',
  freezeTableName: true,
})
export class Cliente extends Model {
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  nome: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  email: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  telefone: string;
}
