import { Ticket } from "../../../domain/Ticket";

export interface ITicketRepository {
    findAll(): Promise<Ticket[]>;
    save(ticket: Ticket): Promise<void>;
}