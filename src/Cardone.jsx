import React from "react";
import "./cardone.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import img1 from "./assets/image/movie1.jpg";
import img2 from"./assets/image/movie2.jpg";
import img3 from "./assets/image/movie3.jpg"
import {MdStar,MdStarOutline } from "react-icons/md";

export default function Cardone(props) {
  return (
    <>
    <div className="c1">
      <img src={props.image} alt="movie" />
      <h3>{props.name}</h3>
      <p>{props.details}</p> 
      <p>{[...Array(5)].map((_,index)=>index<props.rating?
      (<MdStar key ={index} className="text-warning" size={30}/>):
      (<MdStarOutline key ={index} className="text-warning" size={30}/>)
      )}
      </p>

    </div>
    </>
  );
}