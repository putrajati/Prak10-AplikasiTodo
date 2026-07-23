import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  Min,
  MaxLength,
  IsIn,
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty({ message: 'Product name is required' })
  @MaxLength(100, { message: 'Name cannot exceed 100 characters' })
  name: string;

  @IsNumber()
  @IsNotEmpty({ message: 'Price is required' })
  @Min(0, { message: 'Price must be at least 0' })
  price: number;

  @IsString()
  @IsOptional()
  @MaxLength(500, {
    message: 'Description cannot exceed 500 characters',
  })
  description?: string;

  @IsString()
  @IsOptional()
  @IsIn(
    ['electronics', 'clothing', 'food', 'books', 'uncategorized'],
    {
      message:
        'Category must be one of: electronics, clothing, food, books, uncategorized',
    },
  )
  category?: string;

  @IsNumber()
  @IsOptional()
  @Min(0, { message: 'Stock must be at least 0' })
  stock?: number;
}