import { Module } from '@nestjs/common'
import { CadenceModule } from './domains/cadence/cadence.module'
import { EnrollmentModule } from './domains/enrollment/enrollment.module'
import { TemporalModule } from './temporal/temporal.module'

@Module({
  imports: [
    CadenceModule,
    EnrollmentModule,
    TemporalModule,
  ],
})
export class AppModule {}