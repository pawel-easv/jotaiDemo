import {AllBooksAtom} from "./atoms.ts";
import {useEffect} from "react";
import {useAtom} from "jotai";

export default function useInitialize() {
const [, setAllBooks] = useAtom(AllBooksAtom);

useEffect(() => {
    fetch("https://fakerestapi.azurewebsites.net/api/v1/Books").then(
        res => res.json().then(
            json => setAllBooks(json)))
},[])

}