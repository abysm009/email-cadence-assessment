import { Inject, Injectable } from '@nestjs/common'
import { Client } from '@temporalio/client'
import { randomUUID } from 'crypto'
import { CadenceRepo } from '../cadence/cadence.repo'

// Import workflow TYPES ONLY (important!)
import type { cadenceWorkflow } from '../../../../worker/src/workflows/cadence.workflow'
import { updateCadenceSignal, getStateQuery } from '../../../../worker/src/workflows/cadence.workflow'

@Injectable()
export class EnrollmentService {
    constructor(
        private readonly cadenceRepo: CadenceRepo,
        @Inject('TEMPORAL_CLIENT')
        private readonly client: Client,
    ) { }

    async enroll(cadenceId: string, email: string) {
        const cadence = this.cadenceRepo.findById(cadenceId)

        const workflowId = `enrollment-${randomUUID()}`

        await this.client.workflow.start<typeof cadenceWorkflow>(
            'cadenceWorkflow',
            {
                workflowId,
                taskQueue: process.env.TEMPORAL_TASK_QUEUE || 'cadence-queue',
                args: [cadence.steps, email],
            },
        )

        return { id: workflowId }
    }

    async getState(id: string) {
        const handle = this.client.workflow.getHandle(id)
        return handle.query(getStateQuery)
    }

    async updateCadence(id: string, steps: any[]) {
        const handle = this.client.workflow.getHandle(id)
        await handle.signal(updateCadenceSignal, steps)

        return { updated: true }
    }
}
