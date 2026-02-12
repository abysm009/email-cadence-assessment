import { Provider } from '@nestjs/common'
import { Client, Connection } from '@temporalio/client'

export const TemporalProvider: Provider = {
  provide: 'TEMPORAL_CLIENT',
  useFactory: async () => {
    const connection = await Connection.connect({
      address: process.env.TEMPORAL_ADDRESS || 'localhost:7233',
    })

    return new Client({
      connection,
      namespace: process.env.TEMPORAL_NAMESPACE || 'default',
    })
  },
}
