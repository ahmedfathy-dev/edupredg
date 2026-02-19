
import React from 'react';
import SectionHeader from './sectionHeader';
import { coursesData } from '../data';
import Course from './Course';

export default function Courses() {
  return (
    <section id="courses">
      <div className="container">
        <SectionHeader
          title="Make Online education accessible"
          description="Education is the most powerful tool to unlock potential, ignite curiosity, and shape a brighter future. Our platform offers engaging, accessible, and high-quality courses designed to help learners build real-world skills and achieve their goals in a rapidly changing world."
        />

        <div className="courses-container">
          {coursesData.map((course) => {
            const {
              id,
              department,
              description,
              discount,
              duration,
              img,
              lessons,
              price,
              rating,
              sales,
              title,
            } = course;

            return (
              <Course
                key={id}
                id={id}
                department={department}
                description={description}
                discount={discount}
                duration={duration}
                img={img}
                lessons={lessons}
                price={price}
                rating={rating}
                sales={sales}
                title={title}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}