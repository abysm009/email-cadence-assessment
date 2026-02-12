import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common'
import { CadenceRepo } from './cadence.repo'
import { CreateCadenceDto } from './dto/create-cadence.dto'

@Controller('cadences')
export class CadenceController {
    constructor(private readonly repo: CadenceRepo) { }

    @Post()
    create(@Body() dto: CreateCadenceDto) {
        return this.repo.create(dto)
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.repo.findById(id)
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() dto: CreateCadenceDto) {
        return this.repo.update(id, dto)
    }

    @Get()
    findAll() {
        return this.repo.findAll()
    }
}
