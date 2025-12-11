import { createBrowserRouter } from "react-router-dom";
import TicketPricing from "../pages/TicketPrice/TicketPricing";
import HomePage from "../pages/Home/HomePage";
import HomeScreent from "../pages/HomeScreent/HomeScreent";

// import MovieDetail from "../pages/MovieDetail/MovieDetail";
import Festival from "../pages/Festival/Festival";

import FestivalDetails from "../pages/Festival/FestivalDetails/FestivalDetails";
// import HomePage from "../pages/Home/HomePage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeScreent></HomeScreent>,
        children: [
            {
                index: true,
                element: <HomePage></HomePage>,
            },
            {
                path: "pricing",     
                element: <TicketPricing />
            },

            {
                path: "festival",
                element: <Festival/>
            },
            {
                path: "festivalDetail/:id",
                element: <FestivalDetails/>
            },

            
        ]

    },


])