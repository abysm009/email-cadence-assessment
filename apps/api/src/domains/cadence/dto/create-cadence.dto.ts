import { IsArray, IsString } from 'class-validator'
import { CadenceStep } from '@shared/src/types'

export class CreateCadenceDto {
    @IsString()
    id: string

    @IsString()
    name: string

    @IsArray()
    steps: CadenceStep[]
}
