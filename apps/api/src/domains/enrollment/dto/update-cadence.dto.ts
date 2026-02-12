import { IsArray } from 'class-validator'
import { CadenceStep } from '@shared/src/types'

export class UpdateCadenceDto {
    @IsArray()
    steps: CadenceStep[]
}
