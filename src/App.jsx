import React from 'react';
import Home from './Component/Home/Home';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Main from './Component/Home/Main';
import Products from './Component/Product/Products';

const App = () => {
  const router = createBrowserRouter([
    {
      path:'/',
      element:<Main/>,
      children:([
        {
          path: '/',
          element:<Home/>
        },
        {
          path:'/product',
          element:<Products/>
        }
      ])
    }
  ])
  return (
    <div>
    <RouterProvider router={router}></RouterProvider>
    </div>
  );
};

export default App;