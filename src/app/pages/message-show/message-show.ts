import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { ActivatedRoute } from '@angular/router'
import { StepList } from '../../components/step-list/step-list'
import { StepService } from '../../services/step'
import { Step } from '../../models/step'
import { StepStatus } from '../../models/step-status'

@Component({
    selector: 'app-message-show',
    standalone: true,
    imports: [StepList],
    templateUrl: './message-show.html',
    styleUrl: './message-show.scss',
})

export class MessageShow implements OnInit {
    private readonly route = inject(ActivatedRoute)
    private readonly destroyRef = inject(DestroyRef)
    private readonly stepService = inject(StepService)
    private readonly statusByStepId = new Map<number, StepStatus>()

    readonly steps = signal<Step[]>([])

    ngOnInit(): void {
        const messageId = Number(this.route.snapshot.paramMap.get('id'))

        if (!messageId) {
            return
        }

        this.stepService
            .watchStepStatus(messageId)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
                next: (event) => {
                    this.statusByStepId.set(event.workflow_step_id, event.status)
                    this.steps.update((currentSteps) =>
                        currentSteps.map((step) =>
                            step.id === event.workflow_step_id
                                ? { ...step, status: event.status }
                                : step
                        )
                    )
                },
            })

        this.stepService
            .getSteps(messageId)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
                next: (steps) => {
                    this.steps.set(
                        steps.map((step) => ({
                            ...step,
                            status: this.statusByStepId.get(step.id) ?? step.status,
                        }))
                    )
                },
                error: (err) => {
                    console.error('Error al cargar steps:', err)
                },
            })
    }
}
