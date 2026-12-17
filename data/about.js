// 关于我。{name} 等会读取 profile.js，{email} 来自 contact.js。
// 两对星号之间的文字会加粗。每段单独一行，新增示例见下方。
window.about = {
  nav: "关于",
  title: "关于我",
  subtitle: "简单介绍一下自己",
  paragraphs: [
    "我是 **{name}**，目前就读于 **{school}** {major}专业， {grade}在读，方向是{direction}。",
    "从大一开始接触 HTML / CSS，后来慢慢学 JavaScript 和 React， 现在主要在做课程项目和自己的小作品，也在尝试参与开源。",
    "{hobbyIntro}", // 兴趣段落在 hobbies.js 中改
    // "这是新的一段。",  ← 复制引号和内容及末尾逗号到下一行即可
  ],
  // 右侧资料卡。每行依次是项目名称和显示内容。整行删除即可隐藏该项。
  facts: [
    ["学校", "{school}"],
    ["专业", "{major}"],
    ["年级", "{grade}"],
    ["方向", "{direction}"],
    ["邮箱", "{email}"],
    // ["城市", "城市名"],
  ],
};
