![甘法大知网助手 3.2.9 · 浏览器用户脚本](assets/cover.png)

<p align="center"><strong>勾选论文，补全卷期和页码，一键整理参考文献与法学脚注。</strong></p>

<p align="center">
  <a href="#更新日志"><img src="assets/badge-version.svg" alt="VERSION 3.2.9"></a>
  <a href="LICENSE"><img src="assets/badge-license.svg" alt="LICENSE GPL-3.0-ONLY"></a>
  <a href="https://raw.githubusercontent.com/zhikanyeye/GSUPL-CNKI/v3.2.9/GSUPL-CNKI.user.js"><img src="assets/badge-install.svg" alt="INSTALL USER.JS"></a>
  <a href="https://scriptcat.org/zh-CN/script-show-page/9969"><img src="assets/badge-cat.svg" alt="SCRIPTCAT INSTALL"></a>
  <a href="https://github.com/zhikanyeye"><img src="assets/badge-author.svg" alt="AUTHOR zhikanyeye"></a>
</p>

<p align="center">
  <a href="#安装脚本"><img src="assets/nav-install.png" width="142" alt="安装脚本"></a>
  <a href="GUIDE.md"><img src="assets/nav-guide.png" width="142" alt="图文教程"></a>
  <a href="https://img.flexxi.me/file/mq2N0Z60.mp4"><img src="assets/nav-video.png" width="142" alt="观看 70 秒演示"></a>
  <a href="#常见问题"><img src="assets/nav-faq.png" width="142" alt="常见问题"></a>
</p>

<p align="center"><a href="https://scriptcat.org/zh-CN/script-show-page/9969">脚本猫</a>　·　<a href="https://raw.githubusercontent.com/zhikanyeye/GSUPL-CNKI/v3.2.9/GSUPL-CNKI.user.js"><strong>直接安装 3.2.9</strong></a>　·　<a href="#功能一览">功能一览</a>　·　<a href="#学校入口和全文权限">使用边界</a>　·　<a href="#更新日志">更新日志</a>　·　<a href="https://github.com/zhikanyeye/GSUPL-CNKI/issues">反馈问题</a></p>

> **学校登录只代表入口可用。** 使用程序下载或批量下载前，请分别确认学校和数据库允许相应操作。遇到付费、验证码、额度或访问限制时请停止。请尊重论文作者、出版单位和中国知网的权益。

## 功能一览

| 你想做什么 | 在哪里操作 | 可得到的结果 |
| :--- | :--- | :--- |
| 比较检索结果 | 批量下载 → 勾选或导入网页勾选 | 题名、作者、来源、日期、被引、下载次数和可用的期刊标签 |
| 补齐文献信息 | 勾选后自动查询 → 查看明细 | 核对卷、期、页码和 DOI，找出仍缺信息的条目 |
| 写文末参考文献 | 选格式 → 复制参考文献 | GB/T 7714-2025、MLA 或 APA，可开关编号 |
| 标明引用页 | 法学脚注 → 预览与编辑 | 手工改为实际引用页，复制到文稿或保存 TXT |
| 建立文献库 | 导出题录 | RIS、BibTeX、EndNote、CSV 或引文 TXT |
| 保存已获授权的全文 | 详情页或批量面板 | PDF、CAJ 或 ZIP，须另行确认[全文权限](#学校入口和全文权限) |

## 安装脚本

先安装 [篡改猴](https://www.tampermonkey.net/) 或 [脚本猫](https://docs.scriptcat.org/docs/use/script_installation/) 等脚本管理器，再选择一个入口。已安装旧版的用户请先备份自己的修改，只启用一个版本。

| 安装入口 | 说明 |
| :--- | :--- |
| [**脚本猫安装**](https://scriptcat.org/scripts/code/9969/%E7%94%98%E6%B3%95%E5%A4%A7%E7%9F%A5%E7%BD%91%E5%8A%A9%E6%89%8B.user.js) · [详情页](https://scriptcat.org/zh-CN/script-show-page/9969) | 在脚本猫查看版本、权限和更新记录。 |
| [**直接安装 v3.2.9**](https://raw.githubusercontent.com/zhikanyeye/GSUPL-CNKI/v3.2.9/GSUPL-CNKI.user.js) | 固定版本，点击后在管理器中核对脚本名称、作者和权限。 |
| [GitHub 最新源码直链](https://raw.githubusercontent.com/zhikanyeye/GSUPL-CNKI/main/GSUPL-CNKI.user.js) | 跟随主分支，内容可能随提交变化。 |
| [查看源码](GSUPL-CNKI.user.js) · [校验文件](SHA256SUMS.txt) | 手动安装时将完整源码粘贴到管理器的新建脚本中，按 `Ctrl + S` 保存。 |

刷新知网检索结果页，点击右下角 **批量下载**，看到 **甘法大知网助手 3.2.9** 即可开始整理题录。打开面板不会自动下载全文。

校验清单对应本仓库中的原始文件。脚本猫 3.2.9 的安装文件少了末尾一个换行，逐行内容相同，文件哈希不同。

> **学校适配范围**<br>
> 本项目仅提供甘肃政法大学的默认配置。**其他高校的远程访问认证接口，请在本校授权范围内自行探索、适配和测试。** 暂不提供外校接口或兼容性保证。

个人维护，非学校、图书馆或知网官方产品。打开面板可能触发刊页查询，勾选后会读取公开详情。使用前请确认相应许可，并阅读[全文权限与合理使用](#学校入口和全文权限)及[数据与权限](#数据与权限)。

## 视频教程

[![点击播放 70 秒演示，从勾选文献到修改脚注和导出 RIS](assets/poster.png)](https://img.flexxi.me/file/mq2N0Z60.mp4)

**[▶ 在线播放 · 70 秒](https://img.flexxi.me/file/mq2N0Z60.mp4)**　·　[GitHub 备用 MP4](https://raw.githubusercontent.com/zhikanyeye/GSUPL-CNKI/v3.2.9/assets/tutorial.mp4)　·　[分步图文教程](GUIDE.md)　·　[中文字幕](assets/tutorial.vtt)

点击时间可从对应步骤开始观看。

| 时间 | 操作 | 时间 | 操作 |
| :--- | :--- | :--- | :--- |
| [00:00](https://img.flexxi.me/file/mq2N0Z60.mp4#t=0) | 打开面板 | [00:36](https://img.flexxi.me/file/mq2N0Z60.mp4#t=36.49) | 修改并复制脚注 |
| [00:09](https://img.flexxi.me/file/mq2N0Z60.mp4#t=8.59) | 勾选文献 | [00:44](https://img.flexxi.me/file/mq2N0Z60.mp4#t=43.79) | 导出题录 |
| [00:19](https://img.flexxi.me/file/mq2N0Z60.mp4#t=19.33) | 生成引文 | [00:54](https://img.flexxi.me/file/mq2N0Z60.mp4#t=53.89) | 查看全文入口 |

演示在独立 Edge 窗口运行 3.2.9 脚本。题录、页面和站点响应均为模拟数据，未登录学校或下载真实全文。脚本猫扩展与真实学校环境的联合验证尚未完成。

## 从勾选到复制

![两篇论文已选中，面板显示作者、刊名、卷期、页码、被引次数和期刊标签](assets/selection.png)

| 步骤 | 在面板里怎么做 |
| :--- | :--- |
| **01　选择** | 勾选需要的论文，或点 **导入网页勾选**。打开面板不会自动下载全文。 |
| **02　核对** | 等待自动补全卷期、页码和 DOI。在 **来源 / 收录** 下查看结果。点列标题可按来源、日期、被引或下载次数排序。 |
| **03　引用** | 选格式和编号，点 **复制参考文献**。想逐条修改时点 **预览与编辑**。复制和导出沿用当前面板顺序。 |

引文由脚本根据题录生成。请对照原文和院系要求核对作者顺序、标点、斜体、卷期和具体页码。

## 一篇论文，两种页码

下面以一篇虚构的论文为例。文章刊在第 **23—38 页**，引用的观点在第 **27 页**。只需勾选一次，就能分别整理文末参考文献和页下注。

| 放在哪里 | 同一篇文章的两种写法 |
| :--- | :--- |
| **文末参考文献** | [1]林沐,许舟.城市更新中的公众参与机制[J].示例法学评论,2025,29(5):**23-38**.DOI:10.0000/demo.2025.05. |
| **法学脚注** | 林沐、许舟：《城市更新中的公众参与机制》，载《示例法学评论》2025年第5期，**第27页**。 |

在 **预览与编辑** 里修改脚注，点 **复制预览内容** 或 **保存 TXT** 后再返回列表。导出的 RIS 仍会保留整篇页码。

<details>
<summary><strong>查看改好页码后的脚注预览</strong></summary>

![第一条脚注已改为第27页，第二条仍保留文章起止页](assets/footnote.jpg)

</details>

## 导出到文献库

在列表右侧选好格式，点 **导出题录**。编辑过的引文请在预览页另存。

| 使用场景 | 选择格式 | 文件用途 |
| :--- | :--- | :--- |
| Zotero 等文献管理软件 | **RIS** | 导入题录，保留原始页段 |
| Excel 等表格软件 | **CSV** | 核对题名、关键词、被引和缺项 |
| LaTeX | **BibTeX** | 将 `.bib` 文件加入项目 |
| EndNote | **EndNote** | 导入 `.enw` 标记文件 |
| Word 或纯文本 | **引文 TXT** | 保存按模板生成的引文。手改版本请点 **保存 TXT** |

## 学校入口和全文权限

> **学校入口亮绿灯，只说明代理下的知网首页可用。** 单篇访问、程序下载和批量下载各自受授权限制。未确认获准时，请勿使用对应功能。

整理公开题录、生成引文和导出题录无需先通过学校核验。打开论文详情页时，脚本会尝试核验学校入口，检测到需要登录时可能自动打开学校页面。请核对域名，仅在[甘肃政法大学官方远程访问入口](https://libvpnn.gsupl.edu.cn/)完成本人登录。

| 看到的情况 | 建议操作 |
| :--- | :--- |
| 学校入口要求登录 | 在学校官方页面登录，切回原标签页等待复核，必要时点 **重新核验**。 |
| 入口已核验，单篇仍暂停 | 查看论文详情或文件下载的提示，可点 **在学校页继续** 或 **打开学校版论文页**。切回时只复核状态，不会自动重发文件请求。 |
| 获准使用程序下载 | 在详情页选择获准的 **PDF** 或 **CAJ**。具体文献和格式以原站权限为准。 |
| 另获批量操作许可 | 在面板选择格式，点 **下载 ZIP**。若中途暂停，先用 `Ctrl + J` 检查已保存的文件，取消勾选已单独保存的论文。 |
| 出现付费、验证码、限额或访问限制 | 停止脚本操作，按原站提示处理。不得规避或破解登录、验证码、付费、频率、额度及授权限制。 |

### 合理使用与知识产权

请尊重论文作者、出版单位和中国知网的知识产权及相关权益。仅在本人获准的学习研究范围内使用。不得共享账号、批量采集建库、转售或向他人传播受限全文。

[中国知网会员服务使用协议](https://wap.oversea.cnki.net/cn/member/agreement.html)第 6.2、6.3 条对适用该协议的个人会员规定了程序下载和文献传播限制。学校机构授权请以实际合同、图书馆规定及数据库要求为准。无法确认时，请暂停相应操作并咨询图书馆。

## 常见问题

<details>
<summary><strong>已处理 20 篇，为什么详情只核对了 19 篇？</strong></summary>

“已处理”统计尝试过的篇数，“详情已核对”统计成功匹配详情题名的篇数。点 **查看明细** 找出未匹配的论文。处理完原站提示后可点 **重试未核对**。已匹配的详情也可能缺少页码，请对照原文核实。

</details>

<details>
<summary><strong>“重查期刊标签”有什么用？CSSCI 代表发表当年的收录情况吗？</strong></summary>

打开面板时会查询可识别的刊页，**重查期刊标签** 用于补查尚未取得标签的期刊。若需验证，可点 **刊页 ↗** 按原站提示操作，等标签显示后返回。北大核心、CSSCI、AMI 等只反映当前刊页标注，发表当年的收录情况请查当年目录。

</details>

<details>
<summary><strong>已经登录，为什么单篇仍然暂停？</strong></summary>

先看提示指向学校入口、论文详情还是文件下载。若学校入口已亮绿灯，请检查该篇论文和所选格式的访问权限，避免重复登录或连续重试。

</details>

<details>
<summary><strong>其他学校能直接切换认证接口吗？</strong></summary>

本版只预设甘肃政法大学入口。管理器里的 **设置学校知网路径** 只能调整当前学校的代理路径，不能切换学校域名。其他高校的远程访问认证接口，请在本校授权范围内自行探索、适配和测试。请勿在反馈中粘贴带有登录参数的链接。

</details>

## 数据与权限

| 触发时机 | 用途和去向 |
| :--- | :--- |
| 查刊、补全题录 | 向 `kns.cnki.net` 和 `navi.cnki.net` 请求公开详情与刊页。合计最多并行 5 个请求，取消勾选可停止尚未开始的补全。 |
| 核验学校入口 | 通过 `libvpnn.gsupl.edu.cn` 使用浏览器已有的学校会话。脚本不要求输入或保存账号、密码、验证码，不向公开题录接口转发学校凭据。 |
| 保存设置、同步刊页 | 脚本管理器记录学校路径、防止重复打开登录页的时间及刊页同步信息。刊页回传结果只在 10 分钟内采纳。 |
| 复制、导出、保存 | 按操作写入剪贴板或交由浏览器保存。ZIP 在浏览器内打包，无需上传论文到打包服务。 |

本版没有远程代码依赖。请核对安装来源和更新权限。遇到异常跳转或权限变化请先停用脚本。公共电脑使用后请退出学校平台并移除个人文件。

## 更新日志

### v3.2.9

- 区分学校入口、论文详情和文件下载的核验结果。忽略页面模板和隐藏登录框，减少已登录时的重复提示。
- 从学校页面返回后重新检查入口和当前文献状态。恢复后由用户决定是否再次请求文件。
- 随版本提供六步图文教程、演示视频、中文字幕和文件校验清单。

## 反馈与共建

欢迎在 [GitHub Issues](https://github.com/zhikanyeye/GSUPL-CNKI/issues) 反馈问题，或提交改进引文格式、页面适配和教程的 [Pull Request](https://github.com/zhikanyeye/GSUPL-CNKI/pulls)。请写明脚本、浏览器、管理器版本、页面类型、复现步骤和预期结果。

**发图前请遮住姓名、学号、地址栏和检索记录。** 请勿提交账号、密码、Cookie、验证码、完整学校代理链接、响应正文或论文全文。

## 开源许可

脚本由 [zhikanyeye](https://github.com/zhikanyeye) 维护，采用 [GNU GPL v3.0 only](LICENSE)。分发修改版时请保留许可与版权声明，标明改动并按许可证提供对应源码。此许可不授予数据库访问权或第三方论文的复制、传播权。

---

<p align="center"><a href="https://raw.githubusercontent.com/zhikanyeye/GSUPL-CNKI/v3.2.9/GSUPL-CNKI.user.js">直接安装</a>　·　<a href="GUIDE.md">图文教程</a>　·　<a href="https://img.flexxi.me/file/mq2N0Z60.mp4">演示视频</a>　·　<a href="#常见问题">常见问题</a>　·　<a href="https://github.com/zhikanyeye/GSUPL-CNKI/issues">提交反馈</a></p>
