import React, { useState } from "react";
import RestaurantCard from "./RestaurantCard"
import { resList } from "../utils/mockData";

const Body = () => {
   const [listOfRestaurant, setListOfRestaurant] = useState(resList);
  return (
    <div className="body">
      <div className="search">Search</div>
      <div className="res-filter">
        <button className="filter-btn" onClick={() => {
          let filteredList = listOfRestaurant.filter((res) => res.info.avgRating < 4)
          setListOfRestaurant(filteredList);
          }}>Filter
        </button>
      </div>
      <div className="restro-container">
        {listOfRestaurant.map((restaurant) => (
          <RestaurantCard key={restaurant.info.id} resData={restaurant}
        />
        ))}
        
      </div>
    </div>
  );
};

export default Body;
