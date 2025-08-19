import {AllBooksAtom} from "./atoms.ts";
import {useAtom} from "jotai";
import {useNavigate} from "react-router";

export default function BooksList(){
    const [books] = useAtom(AllBooksAtom);
    const navigate = useNavigate();

    return(
        <div>
        {books.map((book)=>{
            return(
                <button key={book.id} onClick={() => navigate("/books/" + book.id)}>{book.title}</button>
            )
        })}
    </div>
    )
}