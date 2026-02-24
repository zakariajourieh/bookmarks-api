import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import { IsEmail, isEmail, IsOptional, IsString, isString } from 'class-validator';

export class UpdateUserDto {

    @IsOptional()
    @IsEmail()
    email!: string

    @IsString()
    @IsOptional()
    firstName!: string

    @IsString()
    @IsOptional()
    lastName!: string
}
