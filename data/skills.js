// 每个 items 列表里写技能名称。新增技能时在 ] 前加 , "新技能"
// 新增分组可复制这一整行到 groups 中，去掉开头的 // 
// { title: "新分组", color: "gray", items: ["技能一", "技能二"] },
// color 可选 blue（蓝色）、gray（灰色）、light（浅色）。
window.skillsData = {
  nav: "技能",
  title: "技能与学习",
  subtitle: "按目前掌握的程度分组",
  groups: [
    { title: "正在学", color: "blue", items: ["React", "TypeScript", "Node.js", "Git"] },
    { title: "已经会用", color: "gray", items: ["HTML", "CSS", "JavaScript", "Vue", "Python"] },
    { title: "想学", color: "light", items: ["Next.js", "Figma", "算法与数据结构"] },
  ],
};
