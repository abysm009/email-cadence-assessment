export async function sendEmailActivity(step: any, email: string) {
    const response = {
        success: true,
        messageId: crypto.randomUUID(),
        timestamp: Date.now()
    }

    return response
}