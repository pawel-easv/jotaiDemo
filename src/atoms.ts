import {atom, useAtom} from "jotai";

export interface Book{
    id: number
    title: string
    description: string
    pageCount: number
    excerpt: string
    publishDate: string
}

export const AllBooksAtom = atom<Book[]>([]);
