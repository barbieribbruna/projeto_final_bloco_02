import { HttpException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { Categoria } from '../entities/categoria.entity';
import { CreateCategoriaDto } from '../dto/create-categoria.dto';
import { UpdateCategoriaDto } from '../dto/update-categoria.dto';

@Injectable()
export class CategoriasService {
    constructor(
        @InjectRepository(Categoria)
        private categoriaRepository: Repository<Categoria>,
    ) { }

    // CREATE 
    async create(dto: CreateCategoriaDto): Promise<Categoria> {

        const categoriaExistente = await this.categoriaRepository.findOne({
            where: { nome: dto.nome },
        });

        if (categoriaExistente) {

            throw new HttpException('Já existe uma categoria com esse nome!', HttpStatus.BAD_REQUEST);
        }
        const categoria = this.categoriaRepository.create(dto);
        return this.categoriaRepository.save(categoria);
    }

    // FIND ALL (retorna uma Promise contendo um array de categorias)
    async findAll(): Promise<Categoria[]> {
        return this.categoriaRepository.find();
    }

    // FIND ONE (/:id => busca uma categoria por um ID único e retorna uma Promise)
    async findOne(id: number): Promise<Categoria> {
        const categoria = await this.categoriaRepository.findOne({ where: { id } });

        if (!categoria) {
            throw new NotFoundException('Categoria não encontrada.');
        }
        return categoria;
    }

    //FIND BY NOME (busca todas as categorias que atendam ao filtro informado no 'where')
    async findByNome(nome: string): Promise<Categoria[]> {
        return this.categoriaRepository.find({
            where: { nome: ILike(`%${nome}%`) },
        });
    }

    // UPDATE (busca a categoria pelo ID e atualiza um objeto com novos valores)
    async update(id: number, dto: UpdateCategoriaDto): Promise<Categoria> {
        await this.findOne(id);

        await this.categoriaRepository.update(id, dto);
        return this.findOne(id);
    }

    // DELETE (recebe o ID e retorna uma mensagem de confirmação sobre o delete)
    async delete(id: number): Promise<void> {   // retorna 'void', pois não há 'body' na resposta e segue o padrão REST para DELETE
        await this.findOne(id);
        await this.categoriaRepository.delete(id);
    }

}
