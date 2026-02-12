import { IsEmail, IsString } from 'class-validator'

export class EnrollDto {
    @IsString()
    cadenceId: string

    @IsEmail()
    contactEmail: string
}
