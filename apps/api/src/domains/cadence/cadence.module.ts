import { Module } from '@nestjs/common'
import { CadenceController } from './cadence.controller'
import { CadenceRepo } from './cadence.repo'

@Module({
  controllers: [CadenceController],
  providers: [CadenceRepo],
  exports: [CadenceRepo], // critical for Enrollment
})
export class CadenceModule { }
