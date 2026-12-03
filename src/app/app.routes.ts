import { Routes } from '@angular/router'
import { MessagesPage } from './pages/messages/messages'
import { MessageShow } from './pages/message-show/message-show'

export const routes: Routes = [
    {
        path: 'messages/:id',
        component: MessageShow,
    },
    {
        path: 'orders/:orderId/messages',
        component: MessagesPage,
    },
]
