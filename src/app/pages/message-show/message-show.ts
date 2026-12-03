import { Component, inject, OnDestroy, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { StepList } from '../../components/step-list/step-list'
import { StepService } from '../../services/step'

@Component({
    selector: 'app-message-show',
    standalone: true,
    imports: [StepList],
    templateUrl: './message-show.html',
    styleUrl: './message-show.scss',
})

export class MessageShow implements OnInit, OnDestroy {
    private readonly route = inject(ActivatedRoute)
    private readonly stepService = inject(StepService)

    readonly steps = this.stepService.steps

    ngOnInit(): void {
        const messageId = Number(this.route.snapshot.paramMap.get('id'))
        this.stepService.loadForMessage(messageId)
    }

    ngOnDestroy(): void {
        this.stepService.disconnect()
    }
}
