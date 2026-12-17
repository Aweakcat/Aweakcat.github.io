个人主页使用说明

先解压整个压缩包，再双击 index.html 预览。请保留 css、js、data 和 images 四个文件夹的位置。
用记事本或 VS Code 打开 data 里的文件。请勿直接双击运行 .js 文件。保存为 UTF-8 后刷新网页。

profile.js   姓名、学校、专业、年级、首页介绍、标签及头像。把头像放到 images/avatar.jpg，或修改 avatar 路径。没有图片时显示 fallback 指定的文字。
about.js     关于我
skills.js    技能
contact.js   联系方式
projects.js  项目
hobbies.js   兴趣爱好
life.js      生活动态
study.js     学习记录

第一次试改：在 data/profile.js 找到 name，修改英文双引号里的文字，保留逗号。保存后刷新网页。
第一次新增生活动态：在 data/life.js 顶部复制从 { 到 }, 的模板，不要复制 /* 和 */。粘贴到 records: [ 下方，修改标题、日期和正文后保存。没有记录时该栏目会自动隐藏。
发布前请核对所有示例资料和联系方式。请勿把私人信息写入公开仓库，即使网页暂时没有显示。
使用 GitHub Desktop 时先备份旧版，再把 index.html 和四个文件夹放到仓库根目录。检查变更后再提交和推送。
