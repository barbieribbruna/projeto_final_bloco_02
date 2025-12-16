import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('teste_db')
export class TesteDb {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  mensagem: string;
}
