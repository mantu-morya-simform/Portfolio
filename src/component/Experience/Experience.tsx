import "./experience.css";
import experienceData from "../Data/experienceData.ts";

const Experience = () => {
  return (
    <div id="experience" className="experience__main">
      <div className="experience__head">
        <p className="experience__head__gray">EXPERIENCE</p>
      </div>

      <div className="experience__content">
        <div className="experience__timeline">
          {experienceData.map((exp) => (
            <div key={exp.id} className="experience__card">
              <div className="experience__card__header">
                <div className="experience__card__title">
                  <h3 className="experience__job__title">{exp.title}</h3>
                  <p className="experience__company">{exp.company}</p>
                </div>
                <span className="experience__duration">{exp.duration}</span>
              </div>

              <p className="experience__location">{exp.location}</p>
              <p className="experience__description">{exp.description}</p>

              <ul className="experience__highlights">
                {exp.highlights.map((highlight, index) => (
                  <li key={index} className="experience__highlight__item">
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
