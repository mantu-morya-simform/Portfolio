import "./skills.css";
import { technicalToolkitData } from "../Data/techData";
import { FaLightbulb } from "react-icons/fa6";

const SkillsList = () => {
  return (
    <div id="skills" className="skills__main">
      <div className="skills__head">
        <p className="skills__head__gray">{technicalToolkitData.title}</p>
      </div>

      <div className="skills__content">
        <div className="skills__grid">
          {technicalToolkitData.categories.map((category) => (
            <div key={category.id} className="skill__category">
              <div className="skill__category__header">
                <span className="skill__icon">
                  <FaLightbulb />
                </span>
                <h3 className="skill__category__title">{category.category}</h3>
              </div>
              <div className="skill__items">
                {category.skills.map((skill) => (
                  <div key={skill.id} className="skill__item">
                    <div className="skill__name__container">
                      <span className="skill__name">{skill.name}</span>
                      <span className="skill__percentage">
                        {skill.percentage}%
                      </span>
                    </div>
                    <div className="skill__progress__bar">
                      <div
                        className="skill__progress__fill"
                        style={{ width: `${skill.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkillsList;
