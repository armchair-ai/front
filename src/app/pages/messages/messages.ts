import { Component, inject } from '@angular/core'
import { ActivatedRoute, Router } from '@angular/router'
import { Message } from '../../components/message/message'
import { MessageCreate } from '../../models/message-create'
import { MessageService } from '../../services/message'

@Component({
    selector: 'app-messages-page',
    standalone: true,
    imports: [Message],
    templateUrl: './messages.html',
    styleUrl: './messages.scss',
})

export class MessagesPage {
    private readonly route = inject(ActivatedRoute)
    private readonly router = inject(Router)
    private readonly messageService = inject(MessageService)

    public onSubmit(message: string): void {
        const orderId = Number(this.route.snapshot.paramMap.get('orderId'))
        const payload: MessageCreate = { text: message }

        this.messageService.createMessage(orderId, payload).subscribe({
            next: (message) => {
                this.router.navigate(['/messages', message.id])
            },
            error: (error) => {
                console.error('Failed to create message', error)
            },
        })
    }
}