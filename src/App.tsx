import './App.css'
import useInitialize from "./useInitialize.tsx";
import {createBrowserRouter, RouterProvider} from "react-router";
import BooksList from "./BooksList.tsx";
import BookDetail from "./BookDetail.tsx";


function App() {

    useInitialize();

  return (
    <>
        <RouterProvider router={createBrowserRouter([
            {
                path: "/",
                children: [
                    {
                        path: "/books",
                        element: <BooksList/>
                    },
                    {
                        path: "/books/:bookId",
                        element: <BookDetail/>
                    }
                ]
            }
        ])}>

        </RouterProvider>
    </>
  )
}

export default App
