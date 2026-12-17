// 首页资料。只改英文双引号内的文字，保留每行末尾的英文逗号。
// 姓名会同步到网页标题、导航、头像说明、首页、关于我和页脚。
window.profile = {
  name: "羸弱喵",
  avatar: "images/avatar.jpg", // 照片放在 images 文件夹里。若叫 me.png，这里写 images/me.png
  fallback: "张", // 找不到照片时显示的字。填 "" 会自动取姓名第一个字
  school: "浙江大学",
  major: "材料科学与工程",
  grade: "硕士研究生",
  direction: "半导体薄膜远程外延生长",
  greeting: "你好，我是",
  // {major}、{grade} 会替换成上面的值。也可把整句话换成自己的文字。
  intro: "{major}专业{grade}学生，喜欢植物，想用网页记录自己的成长。",
  // 每个标签单独加引号，用英文逗号隔开。后两个标签可自由修改。
  tags: ["{major}", "{grade}", "喜欢植物", "自我提升", "热爱生活"],
  title: "{name} · 学生主页",
  footer: "©  {name} · 个人主页",
  projectButton: "看看我的植物",
  contactButton: "联系我",
};
