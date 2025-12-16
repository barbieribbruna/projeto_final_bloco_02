import { IsNotEmpty, IsNumber, Min, Length } from 'class-validator';

export class CreateProdutoDto {
  @IsNotEmpty()
  @Length(2, 100)
  nome: string;

  @IsNotEmpty()
  @Length(5, 255)
  descricao: string;

  @IsNumber()
  @Min(0)
  preco: number;

  @IsNotEmpty()
  @Length(2, 100)
  fabricante: string;

  @IsNotEmpty()
  @IsNumber()
  @Min(1)
  categoriaId: number;
}
