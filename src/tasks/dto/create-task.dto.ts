import { IsNotEmpty, IsString, IsOptional} from 'class-validator';

export class CreateTaskDto {
    @IsString()
    @IsNotEmpty()
    title!: string;

    @IsString()
    @IsNotEmpty()
    description!: string;

    @IsOptional()
    @IsString()
    status?: string; // Progress or Open Or Done
}