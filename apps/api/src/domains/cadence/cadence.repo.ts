import { Injectable, NotFoundException } from '@nestjs/common'
import { Cadence } from '@shared/src/types'

@Injectable()
export class CadenceRepo {
    private readonly store = new Map<string, Cadence>()

    create(cadence: Cadence) {
        this.store.set(cadence.id, cadence)
        return cadence
    }

    findById(id: string): Cadence {
        const cadence = this.store.get(id)

        if (!cadence) {
            throw new NotFoundException(`Cadence ${id} not found`)
        }

        return cadence
    }

    update(id: string, cadence: Cadence) {
        this.findById(id) // ensures existence
        this.store.set(id, cadence)
        return cadence
    }

    findAll(): Cadence[] {
        return Array.from(this.store.values())
    }
}
