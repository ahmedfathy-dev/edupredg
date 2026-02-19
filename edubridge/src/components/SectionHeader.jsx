import React from 'react'

 function SectionHeader({title, description,} ) {
  return (
    <div className="section-header">
        <span className="text-primary">Practs Advaice</span>
        <h2>{title}</h2>
        <p>{description}</p>
    </div>
  );
}
export default SectionHeader;