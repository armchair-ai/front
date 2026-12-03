import { Component, computed, inject, input } from '@angular/core'
import { MatIcon } from '@angular/material/icon'
import { StepColorService } from '../../services/step-color'

@Component({
    selector: 'app-step-icon',
    standalone: true,
    imports: [MatIcon],
    templateUrl: './step-icon.html',
    styleUrl: './step-icon.scss',
})
export class StepIcon {
    private readonly stepColorService = inject(StepColorService)

    readonly color = input.required<string>()
    readonly status = input<
        'pending' |
        'running' |
        'completed' |
        'failed'
    >('pending')

    private readonly statusIcons: Record<'pending' | 'running' | 'completed' | 'failed', string> = {
        pending: 'schedule',
        running: 'sync',
        completed: 'check',
        failed: 'priority_high',
    }

    readonly background = computed(() =>
        this.stepColorService.background(this.color())
    )

    readonly icon = computed(() =>
        this.statusIcons[this.status()]
    )
}
