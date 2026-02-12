import { Global, Module } from '@nestjs/common'
import { TemporalProvider } from './temporal.provider'

@Global() // eliminates repetitive imports — senior move
@Module({
    providers: [TemporalProvider],
    exports: [TemporalProvider],
})
export class TemporalModule { }
