import { StepStatus } from './step-status'

export interface StepStatusEvent {
    message_workflow_step_id: number
    message_id: number
    workflow_step_id: number
    status: StepStatus
    started_at: string | null
    finished_at: string | null
}
