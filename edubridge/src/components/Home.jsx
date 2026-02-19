import React from 'react'
import { cardData } from '../data';
import Card from './card';
export default function Home() {
  return (
    <section id='home'>
        <div className="container">
<div className="home-header">
    <span>joun Us</span>
    <h1>Best Learning Opportunities</h1>
    <p> we know how large opjects willact, but things on asmall scale just do not act that way.</p>
    <a href="#" className="btn btn-red">
        Get Quote Now
    </a>
    <a href="#" className="btn btn-transparent">
         learn more
    </a>
</div>
<div className="card-container">
    {cardData.map(card => {
     const{ title, id, bgColor, color, description, img } = card;
        return <Card kay={id} title={title} bgColor={bgColor} color={color} description={description} img={img} 
        />; 
    })}
</div>
        </div>
      </section>
  );
}
