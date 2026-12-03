import { StepStatus } from './step-status'

export interface Step {
    id: number
    order: number
    name: string
    label: string
    status: StepStatus
}