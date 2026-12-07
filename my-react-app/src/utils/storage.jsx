const KEY = "students";

const defaults = [
  { id: 1, name: "kutty", age: 21, department: "Computer Science Cyber Security" },
  { id: 2, name: "rahul", age: 22, department: "Software Systems" },
  { id: 3, name: "nila", age: 21, department: "Computer Science" },
  { id: 4, name: "Sanmathi", age: 19, department: "Information Technology (IT)" },
  { id: 5, name: "viper", age: 21, department: "Artificial Intelligence and Data Science"},
];

export const getStudents = () => {
  try {
    const data = localStorage.getItem(KEY);
    if (!data) {
      localStorage.setItem(KEY, JSON.stringify(defaults));
      return defaults;
    }
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : defaults;
  } catch {
    localStorage.setItem(KEY, JSON.stringify(defaults));
    return defaults;
  }
};

export const saveStudents = (list) =>
  localStorage.setItem(KEY, JSON.stringify(list));