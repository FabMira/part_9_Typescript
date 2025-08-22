import type { CoursePart } from "../types";

interface PartProps {
  courseParts: CoursePart[];
}

const Part = ({ courseParts }: PartProps) => {
  return (
    <div>
      {courseParts.map((part) => {
        switch (part.kind) {
          case "basic":
            return (
              <div key={part.name}>
                <h2>
                  {part.name} {part.exerciseCount}
                </h2>
                <p>{part.description}</p>
              </div>
            );
          case "group":
            return (
              <div key={part.name}>
                <h2>
                  {part.name} {part.exerciseCount}
                </h2>
                <p>project exercises {part.groupProjectCount}</p>
              </div>
            );
          case "background":
            return (
              <div key={part.name}>
                <h2>
                  {part.name} {part.exerciseCount}
                </h2>
                <p>{part.description}</p>
                <p>submit to: {part.backgroundMaterial}</p>
              </div>
            );
          case "special":
            return (
              <div key={part.name}>
                <h2>
                  {part.name} {part.exerciseCount}
                </h2>
                <p>{part.description}</p>
                <p>requirements: {part.requirements.join(", ")}</p>
              </div>
            );
          default:
            return <div></div>;
        }
      })}
    </div>
  );
};

export default Part;
