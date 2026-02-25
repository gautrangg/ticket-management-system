import { Ticket } from "../../domain/Ticket";
import { ITicketRepository } from "../../application/port/out/ITicketRepository";

export class InMemoryTicketRepository implements ITicketRepository {
    private tickets: Map<string, Ticket> = new Map();

    async findAll(): Promise<Ticket[]> {
        return Array.from(this.tickets.values());
    }

    async save(ticket: Ticket): Promise<void> {
        this.tickets.set(ticket.id, ticket);
    }
}