import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Categoria } from '../../categoria/entities/categoria.entity';
import { IsNotEmpty } from 'class-validator';

@Entity({ name: 'tb_produtos' })
export class Produto {
    @PrimaryGeneratedColumn()
    id: number;

    @IsNotEmpty()
    @Column({ length: 100, nullable: false })
    nome: string;

    @IsNotEmpty()
    @Column({ length: 255, nullable: false })
    descricao: string;

    @IsNotEmpty()
    @Column('decimal', { precision: 10, scale: 2, nullable: false })
    preco: number;

    @IsNotEmpty()
    @Column({ length: 100, nullable: false })
    fabricante: string;

    @ManyToOne(() => Categoria, (categoria) => categoria.produtos, {
        onDelete: 'CASCADE',
    })
    categoria: Categoria;
}
