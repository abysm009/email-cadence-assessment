import { Worker } from '@temporalio/worker'


async function run() {
    const worker = await Worker.create({
        workflowsPath: require.resolve('./workflows/cadence.workflow'),
        activities: require('./activities/sendEmail'),
        taskQueue: process.env.TEMPORAL_TASK_QUEUE || 'cadence-queue'
    })


    await worker.run()
}


run()