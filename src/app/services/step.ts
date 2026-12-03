import { inject, Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs'
import { environment } from '../../environments/environment'
import { Step } from '../models/step'
import { StepStatusEvent } from '../models/step-status-event'

@Injectable({
    providedIn: 'root',
})

export class StepService {
    private readonly http = inject(HttpClient)
    private readonly apiBaseUrl = environment.apiUrl.replace(/\/$/, '')
    private readonly wsBaseUrl = this.apiBaseUrl.replace(/^http/, 'ws')

    getSteps(messageId: number): Observable<Step[]> {
        return this.http.get<Step[]>(`${this.apiBaseUrl}/messages/${messageId}/steps`)
    }

    watchStepStatus(messageId: number): Observable<StepStatusEvent> {
        return new Observable<StepStatusEvent>((subscriber) => {
            const socket = new WebSocket(`${this.wsBaseUrl}/ws/messages/${messageId}`)

            socket.onmessage = (event: MessageEvent<string>) => {
                const data: StepStatusEvent = JSON.parse(event.data)
                subscriber.next(data)
            }

            socket.onerror = (err) => {
                console.error('Error en WebSocket de steps:', err)
            }

            socket.onclose = () => {
                subscriber.complete()
            }

            return () => {
                if (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING) {
                    socket.close()
                }
            }
        })
    }
}
