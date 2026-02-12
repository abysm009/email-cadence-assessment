import { proxyActivities, sleep, defineSignal, defineQuery, setHandler } from '@temporalio/workflow'
import type * as activities from '../activities/sendEmail'
import { CadenceStep, WorkflowState } from '@shared/src/types'


const { sendEmailActivity } = proxyActivities<typeof activities>({
    startToCloseTimeout: '1 minute'
})


export const updateCadenceSignal = defineSignal<[CadenceStep[]]>('updateCadence')
export const getStateQuery = defineQuery<WorkflowState>('getState')


export async function cadenceWorkflow(
    steps: CadenceStep[],
    contactEmail: string
): Promise<void> {
    let currentStepIndex = 0
    let stepsVersion = 1
    let status: WorkflowState['status'] = 'RUNNING'


    setHandler(getStateQuery, () => ({
        currentStepIndex,
        stepsVersion,
        status
    }))


    setHandler(updateCadenceSignal, (newSteps) => {
        steps = newSteps
        stepsVersion++


        if (steps.length <= currentStepIndex) {
            status = 'COMPLETED'
        }
    })


    while (currentStepIndex < steps.length && status !== 'COMPLETED') {
        const step = steps[currentStepIndex]


        if (step.type === 'WAIT') {
            console.log(`[WAIT] - Waiting ${step.seconds} seconds before next step.`)
            await sleep(step.seconds * 1000)
        }


        if (step.type === 'SEND_EMAIL') {
            console.log(`[MOCK EMAIL SEND] - To ${contactEmail}`)
            const response = await sendEmailActivity(step, contactEmail)
            console.log(`[MOCK EMAIL RESPONSE] - ${JSON.stringify(response)}`)
        }
    
        currentStepIndex++


        if (steps.length <= currentStepIndex) {
            status = 'COMPLETED'
        }
    }
}