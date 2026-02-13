import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Register from "../pages/Register";
import Login from "../pages/Login";
import TodoList from "../pages/TodoList";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout/>,
    children: [
      {
        index: true,
        element: <Register/>,
      },
      {
        path: "login",
        element: <Login/>
      },
      {
        path: "todo-list",
        element: <TodoList/>
      },
    ]
  }
])

export default router