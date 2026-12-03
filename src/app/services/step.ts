import { computed, inject, Injectable, signal } from '@angular/core'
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

    private readonly _steps = signal<Map<number, Step>>(new Map())
    readonly steps = computed(() => Array.from(this._steps().values()))

    private socket: WebSocket | null = null

    getSteps(messageId: number): Observable<Step[]> {
        return this.http.get<Step[]>(`${this.apiBaseUrl}/messages/${messageId}/steps`)
    }

    loadForMessage(messageId: number): void {
        this.disconnect()
        this._steps.set(new Map())

        this.getSteps(messageId).subscribe({
            next: (steps) => {
                this._steps.set(new Map(steps.map((step) => [step.id, step])))
                this.connectWebSocket(messageId)
            },
            error: (err) => {
                console.error('Error al cargar steps:', err)
            },
        })
    }

    disconnect(): void {
        if (this.socket) {
            if (
                this.socket.readyState === WebSocket.OPEN ||
                this.socket.readyState === WebSocket.CONNECTING
            ) {
                this.socket.close()
            }
            this.socket = null
        }
    }

    private connectWebSocket(messageId: number): void {
        const socket = new WebSocket(`${this.wsBaseUrl}/ws/messages/${messageId}`)
        this.socket = socket

        socket.onmessage = (event: MessageEvent<string>) => {
            const data: StepStatusEvent = JSON.parse(event.data)
            this._steps.update((stepsMap) => {
                const step = stepsMap.get(data.workflow_step_id)
                if (!step) {
                    return stepsMap
                }
                const next = new Map(stepsMap)
                next.set(data.workflow_step_id, { ...step, status: data.status })
                return next
            })
        }

        socket.onerror = (err) => {
            console.error('Error en WebSocket de steps:', err)
        }

        socket.onclose = () => {
            if (this.socket === socket) {
                this.socket = null
            }
        }
    }
}
