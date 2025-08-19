import { useParams } from "react-router";
import {AllBooksAtom} from "./atoms.ts";
import {useAtom} from "jotai";

export type BookDetailParams = {
    bookId: string;
}


export default function BookDetail() {
    const params = useParams<BookDetailParams>();
    const [books] = useAtom(AllBooksAtom);

    return (
        <div>
            {
                books.filter((book)=>{
                    return book.id === parseInt(params.bookId!);
                })[0].description
            }
        </div>
    );
}
