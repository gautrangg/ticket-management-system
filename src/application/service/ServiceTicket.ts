import { Ticket } from "../../domain/Ticket";
import { TicketsUseCase } from "../port/in/TicketUseCase";
import { ITicketRepository } from "../port/out/ITicketRepository";
import { IIdGenerator } from "../port/out/IIdGenerator";

export class TicketService implements TicketsUseCase {
    constructor(
        private ticketRepository: ITicketRepository,
        private idGenerator: IIdGenerator
    ) {}
    async createTicket(title: string, description: string, author: string): Promise<Ticket> {
        const error = Ticket.validate(title, description, author);
        if (error) {
            throw new Error(error);
        }
        const ticket = new Ticket(
            this.idGenerator.generate(),
            title,
            description,
            author,
            new Date()
        );
        await this.ticketRepository.save(ticket);
        return ticket;
    }
    async listAll(): Promise<Ticket[]> {
        return this.ticketRepository.findAll();
    }
}