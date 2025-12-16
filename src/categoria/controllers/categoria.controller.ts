import { Controller, Get, Post, Body, Patch, Param, Delete, HttpCode, HttpStatus, ParseIntPipe, Put } from '@nestjs/common';
import { CreateCategoriaDto } from '../dto/create-categoria.dto';
import { UpdateCategoriaDto } from '../dto/update-categoria.dto';
import { CategoriasService } from '../services/categoria.service';
import { Categoria } from '../entities/categoria.entity';

@Controller('/categorias')
export class CategoriasController {
    constructor(private readonly categoriasService: CategoriasService) { }

    // POST => /categorias (cria uma nova categoria)
    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() dto: CreateCategoriaDto): Promise<Categoria> {
        return this.categoriasService.create(dto);
    }

    // GET => /categorias (retorna todas as categorias)
    @Get()
    @HttpCode(HttpStatus.OK)
    findAll(): Promise<Categoria[]> {
        return this.categoriasService.findAll();
    }

    // GET => /categorias/:id (retorna uma categoria pelo ID)
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number): Promise<Categoria> {
        return this.categoriasService.findOne(id);
    }

    // GET => /categorias/nome/:nome (busca categorias pelo nome (contém))
    @Get('nome/:nome')
    @HttpCode(HttpStatus.OK)
    findByNome(@Param('nome') nome: string): Promise<Categoria[]> {
        return this.categoriasService.findByNome(nome);
    }

    // PUT => /categorias/:id (atualiza uma categoria existente)
    @Put('/:id')
    @HttpCode(HttpStatus.OK)
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateCategoriaDto): Promise<Categoria> {
        return this.categoriasService.update(id, dto);
    }

    // DELETEv => /categorias/:id (deleta uma categoria pelo ID)
    @Delete('/:id')
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
        return this.categoriasService.delete(id);
    }
}

