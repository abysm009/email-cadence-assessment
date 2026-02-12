import { Body, Controller, Get, Param, Post } from '@nestjs/common'
import { EnrollmentService } from './enrollment.service'
import { EnrollDto } from './dto/enroll.dto'
import { UpdateCadenceDto } from './dto/update-cadence.dto'

@Controller('enrollments')
export class EnrollmentController {
    constructor(private readonly service: EnrollmentService) { }

    @Post()
    enroll(@Body() dto: EnrollDto) {
        return this.service.enroll(dto.cadenceId, dto.contactEmail)
    }

    @Get(':id')
    getState(@Param('id') id: string) {
        return this.service.getState(id)
    }

    @Post(':id/update-cadence')
    updateCadence(
        @Param('id') id: string,
        @Body() dto: UpdateCadenceDto,
    ) {
        return this.service.updateCadence(id, dto.steps)
    }
}
