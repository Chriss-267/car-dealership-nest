import { IsString, IsUUID, MinLength } from "class-validator";

export class CreateBrandDto {

    @IsString()
    @IsUUID()
    id: string;

    @IsString()
    @MinLength(1)
    name: string;

}
