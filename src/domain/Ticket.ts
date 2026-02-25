export class Ticket {
    constructor(
        public id: string,
        public title: string,
        public description: string,
        public author: string,
        public createdAt: Date,
    ) {}

    static validate(title: string, description: string, author: string): string | null {
        if (!title || title.length > 200 || title.length === 0) {
            return 'Title is required and must be ≤ 200 characters';
        }
        if (!description || description.length > 1000 || description.length === 0) {
            return 'Description is required and must be ≤ 1000 characters';
        }
        if (!author || !author.includes('@')) {
            return 'Author must be a valid email address';
    }
        return null;
}
}