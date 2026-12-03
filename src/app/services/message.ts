import { inject, Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Observable, throwError } from 'rxjs'
import { environment } from '../../environments/environment'
import { MessageCreate } from '../models/message-create'
import { MessageResponse } from '../models/message-response'

@Injectable({
    providedIn: 'root',
})

export class MessageService {
    private readonly http = inject(HttpClient)

    createMessage(orderId: number, payload: MessageCreate): Observable<MessageResponse> {
        const trimmedText = payload.text.trim()

        if (!Number.isInteger(orderId) || orderId <= 0) {
            return throwError(() => new Error('Invalid order ID'))
        }

        if (!trimmedText) {
            return throwError(() => new Error('Message text cannot be empty'))
        }

        const body: MessageCreate = { text: trimmedText }
        const url = `${environment.apiUrl}/orders/${encodeURIComponent(orderId)}/messages`

        return this.http.post<MessageResponse>(url, body)
    }
}
