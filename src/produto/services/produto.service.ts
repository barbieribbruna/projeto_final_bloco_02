import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { Produto } from '../entities/produto.entity';
import { CreateProdutoDto } from '../dto/create-produto.dto';
import { UpdateProdutoDto } from '../dto/update-produto.dto';

@Injectable()
export class ProdutoService {
    constructor(
        @InjectRepository(Produto)
        private produtoRepository: Repository<Produto>,
    ) { }

    async create(dto: CreateProdutoDto): Promise<Produto> {     
        const produto = this.produtoRepository.create(dto);    
        return this.produtoRepository.save(produto);    
    }

    async findAll(): Promise<Produto[]> {       
        return this.produtoRepository.find({ relations: { categoria: true } });
    }

    async findOne(id: number): Promise<Produto> {      

        const produto = await this.produtoRepository.findOne({
            where: {id},
            relations: { categoria: true }    
        });

        if (!produto) {
            throw new NotFoundException('Produto não encontrado') 
        }
        return produto;
    }

    async findByNome(nome: string): Promise<Produto[]> { 

        return this.produtoRepository.find({  

            where: {
                nome: Like(`%${nome}%`)
,
            },
            relations: { categoria: true }
        });
    }

    async update(id: number, dto: UpdateProdutoDto): Promise<Produto> {     

        const produto = await this.findOne(id); 

        Object.assign(produto, dto); 
        return this.produtoRepository.save(produto);
    }
                                
    async delete(id: number): Promise<void> {        
        await this.produtoRepository.delete(id); 
    }
}

//     async create(usuario: Produto): Promise<Produto> {
//         return await this.produtoRepository.save(usuario);
//     }

//     async findAll(): Promise<Produto[]> {
//         return this.produtoRepository.find({ relations: { categoria: true } });
//     }

//     async findOne(id: number): Promise<Produto> {
//         const produto = await this.produtoRepository.findOne({
//             where: { id },
//             relations: { categoria: true },
//         });

//         if (!produto) throw new NotFoundException('Produto não encontrado.');
//         return produto;
//     }

//     async findByNome(nome: string): Promise<Produto[]> {
//         return this.produtoRepository.find({
//             where: { nome: Like(`%${nome}%`) },
//             relations: { categoria: true },
//         });
//     }

//     async update(id: number, dto: UpdateProdutoDto): Promise<Produto> {
//         await this.findOne(id);

//         const dados: any = { ...dto };

//         if (dto.categoriaId) {
//             dados.categoria = { id: dto.categoriaId };
//             delete dados.categoriaId;
//         }

//         await this.produtoRepository.update(id, dados);
//         return this.findOne(id);
//     }

//     async delete(id: number): Promise<void> {
//         await this.findOne(id);
//         await this.produtoRepository.delete(id);
//     }
// }
