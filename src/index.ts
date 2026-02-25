import express from 'express';
import { TicketController } from './adapters/in/TicketController';
import { InMemoryTicketRepository } from './adapters/out/InMemoryTicketRepository';
import { UuidIdGenarator } from './adapters/out/UuidIdGenarator';
import { TicketService } from './application/service/ServiceTicket';

const app = express();
app.use(express.json());

const repository = new InMemoryTicketRepository();
const idGenerator = new UuidIdGenarator();
const ticketService = new TicketService(repository, idGenerator);
const ticketController = new TicketController(ticketService);

app.post('/tickets', ticketController.createTicket);
app.get('/tickets', ticketController.listTickets);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});