export interface Book {
    id: number;
    title: string;
    author: string;
    year: number;
    available: boolean;
}

export type BookParams = {
    id: string;
};
