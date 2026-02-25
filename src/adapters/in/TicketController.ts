import { Request, Response } from "express";
import { TicketsUseCase } from "../../application/port/in/TicketUseCase";

export class TicketController { 
    constructor(
        private TicketsUseCase: TicketsUseCase,
    ) {}

    createTicket = async (req: Request, res: Response) => {
    
        try {
            const { title, description, author } = req.body;
            const ticket = await this.TicketsUseCase.createTicket(title, description, author);
            res.status(201).json(ticket);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    };

    listTickets = async (req: Request, res: Response) => {
        try {
            const tickets = await this.TicketsUseCase.listAll();
            res.json(tickets);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        };

}
}