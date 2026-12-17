// 首页资料。只改英文双引号内的文字，保留每行末尾的英文逗号。
// 姓名会同步到网页标题、导航、头像说明、首页、关于我和页脚。
window.profile = {
  name: "羸弱喵",
  avatar: "images/avatar.jpg", // 照片放在 images 文件夹里。若叫 me.png，这里写 images/me.png
  fallback: "张", // 找不到照片时显示的字。填 "" 会自动取姓名第一个字
  school: "XX 大学",
  major: "计算机科学与技术",
  grade: "大二",
  direction: "前端开发",
  greeting: "你好，我是",
  // {major}、{grade} 会替换成上面的值。也可把整句话换成自己的文字。
  intro: "{major}专业{grade}学生，正在学习前端开发，喜欢把想法做成能用的网页。",
  // 每个标签单独加引号，用英文逗号隔开。后两个标签可自由修改。
  tags: ["{major}", "{grade}", "前端方向", "正在学 React"],
  title: "{name} · 学生主页",
  footer: "©  {name} · 个人主页",
  projectButton: "看看我的项目",
  contactButton: "联系我",
};
