import { inject, Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs'
import { environment } from '../../environments/environment'
import { MessageCreate } from '../models/message-create'
import { MessageResponse } from '../models/message-response'

@Injectable({
    providedIn: 'root',
})

export class MessageService {
    private readonly http = inject(HttpClient)

    createMessage(orderId: number, payload: MessageCreate): Observable<MessageResponse> {
        const url = `${environment.apiUrl}/orders/${encodeURIComponent(orderId)}/messages`

        return this.http.post<MessageResponse>(url, payload)
    }
}
