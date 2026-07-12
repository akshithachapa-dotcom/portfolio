import React from 'react'
import "../styles/Skills.css"
function Skills() {
  const skillsData=[{name:"HTML",percentage:90},
  {name:"CSS",percentage:80},
  {name:"JavaScript",percentage:70},
  {name:"React",percentage:60},
  {name:"Node.js",percentage:50}]
  return (
    <div className='skills-container'>
        <h2 className='skills-title'>My Skills</h2>
        <p className="skills-intro">Below are the technologies and tools I'm proficient in, along with my level of expertise:</p>
        <div className="skills-list">
            {skillsData.map((skill,index)=>(
                <div className="skill-item" key={index}>
                    <div className="skill-name">
                        <span>{skill.name}</span>
                        <span>{skill.percentage}%</span>
                    </div>
                    <div className="skill-bar">
                        <div className="skill-progress" style={{ width: `${skill.percentage}%` }}></div>
                    </div>
                </div>

            ))}
        </div>
    </div>
  )
}

export default Skills