export interface CoursePartBase {
  name: string;
  exerciseCount: number;
}

export interface CoursePartBasePlusDesc extends CoursePartBase {
  description: string;
}

export interface CoursePartBasic extends CoursePartBasePlusDesc {
  kind: "basic";
}

export interface CoursePartGroup extends CoursePartBase {
  groupProjectCount: number;
  kind: "group";
}

export interface CoursePartBackground extends CoursePartBasePlusDesc {
  backgroundMaterial: string;
  kind: "background";
}

export interface CoursePartSpecial extends CoursePartBasePlusDesc {
  requirements: string[];
  kind: "special";
}

export type CoursePart =
  | CoursePartBasic
  | CoursePartGroup
  | CoursePartBackground
  | CoursePartSpecial;
