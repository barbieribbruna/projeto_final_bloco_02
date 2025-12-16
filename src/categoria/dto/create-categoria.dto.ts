import { IsNotEmpty, Length } from 'class-validator';

export class CreateCategoriaDto {
  @IsNotEmpty()
  @Length(2, 100)
  nome: string;

  @IsNotEmpty()
  @Length(5, 255)
  descricao: string;
}