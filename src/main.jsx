import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Root from './Components/Root/Root';
import Home from './Components/Home/Home';
import Mobile from './Components/Mobile/Mobile';
import Laptop from './Components/Laptops/Laptop';
import Header from './Components/Header/Header';
import User2 from './Components/User2/User2';
import Users from './Components/Users/Users';
import UserDetail from './Components/UserDetail/UserDetail';
import Posts from './Components/Posts/Posts';
import PostDetails from './Components/PostDetails/PostDetails';
import Comments from './Components/Comments/Comments';
import CommentDetails from './Components/Comment/CommentDetails/CommentDetails';

const userPromise = fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json());

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children:[
      {index: true , Component: Header},
      {path: "/home" , Component: Home},
      {path: "/mobile" , Component: Mobile},
      {path: "/laptop" , Component: Laptop},

      {
        path: '/user',
        loader: () =>
          fetch('https://jsonplaceholder.typicode.com/users'),
        Component: Users
      },

      {
        path: 'user2',
        element: <Suspense fallback='Loading...'>
          <User2 userPromise={userPromise}></User2>
        </Suspense>
      },

      {
        path: "user/:userId",
        loader: ({params}) => fetch(`https://jsonplaceholder.typicode.com/${params.id}`),
        Component: UserDetail
      },

      {
        path: "posts",
        loader: () => fetch("https://jsonplaceholder.typicode.com/posts"),
        Component: Posts
      },

      {
        path: "posts/:postId",
        loader: ({params}) => fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
        Component: PostDetails
      },

      {
        path: 'comments',
        loader: () => fetch('https://jsonplaceholder.typicode.com/comments'),
        Component: Comments
      },      

        

      {
        path: "comments/:commentId",
        loader: ({params}) => fetch(`https://jsonplaceholder.typicode.com/comments/${params.commentId}`),
        Component: CommentDetails
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
