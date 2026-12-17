// 项目。复制下面从 { 到 }, 的全部内容，粘贴到“在这里新增”下方。
// 模板在注释内，不会显示。请不要复制 /* 和 */。排在前面的记录先显示。
/*
    {
      title: "项目标题",
      date: "2026-12-17",
      text: "在这里写正文。",
      tags: ["标签一", "标签二"],
      image: "",
      alt: "",
      url: "",
    },
*/
// date 是日期。tags 是标签，不需要时写 []。图片路径如 images/flower.jpg，alt 写图片说明。
// url 填完整网址。日期、图片、网址可留空 ""。正文需要换行时输入 \n。
// 删除一条记录时，从它的 { 一直删到对应的 }, 为止。保留最后的 ] 和 };。
window.projectsData = {
  nav: "项目",
  title: "项目",
  subtitle: "课程作业与个人小作品",
  linkLabel: "查看详情 →",
  records: [
    // 在这里新增
    {
      title: "校园二手交易平台",
      text: "课程小组项目，负责前端页面与登录注册流程，支持商品发布和搜索筛选。",
      tags: ["Vue 3","Vite","Element Plus"],
      url: "#",
    },
    {
      title: "课程表小工具",
      text: "把课表数据做成可拖拽的周视图，支持导出图片，方便发到班群。",
      tags: ["JavaScript","CSS","localStorage"],
      url: "#",
    },
    {
      title: "个人博客",
      text: "记录学习笔记和踩坑总结，支持标签分类与暗色模式。",
      tags: ["React","Markdown","GitHub Pages"],
      url: "#",
    },
  ],
};
