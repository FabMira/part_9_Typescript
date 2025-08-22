import { Header, Part, Total } from "./components/components";
import type { CoursePart } from "./types";

const App = () => {
  const courseName = "Half Stack application development";

  const courseParts: CoursePart[] = [
    {
      name: "Fundamentals",
      exerciseCount: 10,
      description: "This is an awesome course part",
      kind: "basic",
    },
    {
      name: "Using props to pass data",
      exerciseCount: 7,
      groupProjectCount: 3,
      kind: "group",
    },
    {
      name: "Basics of type Narrowing",
      exerciseCount: 7,
      description: "How to go from unknown to string",
      kind: "basic",
    },
    {
      name: "Deeper type usage",
      exerciseCount: 14,
      description: "Confusing description",
      backgroundMaterial:
        "https://type-level-typescript.com/template-literal-types",
      kind: "background",
    },
    {
      name: "TypeScript in frontend",
      exerciseCount: 10,
      description: "a hard part",
      kind: "basic",
    },
    {
      name: "Backend development",
      exerciseCount: 21,
      description: "Typing the backend",
      requirements: ["nodejs", "jest"],
      kind: "special",
    },
  ];

  courseParts.forEach((part) => {
    switch (part.kind) {
      case "basic":
        console.log(`${part.name} (basic): ${part.exerciseCount} exercises`);
        break;
      case "group":
        console.log(
          `${part.name} (group): ${part.exerciseCount} exercises, ${part.groupProjectCount} group projects`
        );
        break;
      case "background":
        console.log(
          `${part.name} (background): ${part.exerciseCount} exercises, background material: ${part.backgroundMaterial}`
        );
        break;
    }
  });

  return (
    <div>
      <Header title={courseName} />
      <Part courseParts={courseParts} />
      <Total courseParts={courseParts} />
    </div>
  );
};

export default App;
