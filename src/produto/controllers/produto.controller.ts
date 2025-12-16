import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { ProdutoService } from '../services/produto.service';
import { CreateProdutoDto } from '../dto/create-produto.dto';
import { Produto } from '../entities/produto.entity';
import { UpdateProdutoDto } from '../dto/update-produto.dto';


@Controller('produtos')
export class ProdutoController {
  constructor(private readonly produtoService: ProdutoService) {}

  // POST /produtos
  @Post()
  create(@Body() dto: CreateProdutoDto): Promise<Produto> {
    return this.produtoService.create(dto);
  }

  // GET /produtos
  @Get()
  findAll(): Promise<Produto[]> {
    return this.produtoService.findAll();
  }

  // GET /produtos/:id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Produto> {
    return this.produtoService.findOne(id);
  }

  // GET /produtos/nome/:nome
  @Get('nome/:nome')
  findByNome(@Param('nome') nome: string): Promise<Produto[]> {
    return this.produtoService.findByNome(nome);
  }

  // PUT /produtos/:id
  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateProdutoDto,
  ): Promise<Produto> {
    return this.produtoService.update(id, dto);
  }

  // DELETE /produtos/:id
  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.produtoService.delete(id);
  }
}
