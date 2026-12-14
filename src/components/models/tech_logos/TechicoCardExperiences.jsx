const iconMap = {
  "React Developer": "/images/logo/react.png",
  "Python Developer": "/images/logo/python.svg",
  "Backend Developer": "/images/logo/node.png",
  "Interactive Developer": "/images/logo/three.png",
  "Project Manager": "/images/logo/git.svg",
};

const TechIconCardExperience = ({ model }) => (
  <div className="flex-center w-full h-full p-8">
    <img
      src={iconMap[model.name]}
      alt={model.name}
      className="max-h-32 max-w-32 object-contain transition-transform duration-500 group-hover:scale-110"
    />
  </div>
);

export default TechIconCardExperience;