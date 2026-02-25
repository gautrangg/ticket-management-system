import { Ticket } from "../../../domain/Ticket";
export interface TicketsUseCase {
    listAll(): Promise<Ticket[]>;
    createTicket(title: string, description: string, author: string): Promise<Ticket>;
}

