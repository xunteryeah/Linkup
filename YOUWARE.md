# Bomchill 项目说明

Bomchill 是面向黑客松的社交破冰与项目沉淀移动端应用，包含五个主要页面：
- **用户（Users）**：浏览同场 Hackathon 参与者，点击进入聊天对话框，支持 AI 破冰话术与合照对号入座
- **项目（Projects）**：类 Tinder 左右滑动交互，快速评估项目
- **需求（Demand Plaza）**：需求广场，社区发布需求、投票、查看谁在做
- **榜单（Ranking）**：项目排行榜与领奖台展示
- **我（Me）**：个人资料与对外名片展示

## 项目状态

- **项目类型**：React + TypeScript + Vite + Framer Motion
- **样式方案**：Tailwind CSS
- **入口文件**：`src/main.tsx`
- **后端**：Youbase (Hono + Drizzle ORM)
- **后端URL**：`https://staging--g8oyi6axa2ohbbxpr6t4.youbase.cloud`

## 页面结构

```
src/
├── App.tsx               # 底部 5-Tab 导航与页面切换
├── pages/
│   ├── UsersPage.tsx     # 用户列表 + 聊天对话框 + AI 破冰
│   ├── ProjectsPage.tsx  # 项目卡片滑动交互
│   ├── BountiesPage.tsx  # 需求广场（Demand Plaza）
│   ├── LegacyPage.tsx    # 项目遗产库（归档复盘）
│   └── MePage.tsx        # 个人资料展示
├── components/
│   ├── DemandDetail.tsx       # 需求详情（投票、项目追踪）
│   ├── HackathonDetail.tsx    # 黑客松详情（含赞助商展示）
│   ├── ProjectDetail.tsx      # 项目详情
│   ├── BountyDetail.tsx       # 悬赏令详情
│   ├── NetworkGraph.tsx       # 人脉网络图
│   ├── ProfileCardPreview.tsx # 名片预览
│   ├── LegacyDetail.tsx       # 遗产项目详情
│   └── ArchiveForm.tsx        # 项目归档表单
```

## 核心功能

1. **AI 破冰话术**：基于共同参加的 Hackathon 和项目自动生成个性化开场白
2. **合照对号入座**：发送合照帮助双方确认身份
3. **赞助商系统**：在黑客松页面展示赞助商Logo，分铂金/金/银/铜四个等级
4. **需求广场**：社区发布需求，支持投票（上/下），追踪哪些项目正在解决该需求
5. **申请加入团队**：在项目详情页可以申请加入正在招募的团队，填写技能和自我介绍

## 数据库表结构

- `members` - 成员信息
- `hackathons` - 黑客松活动
- `projects` - 项目信息
- `project_members` - 项目成员关联
- `tags` / `entity_tags` - 标签系统
- `project_votes` - 项目投票
- `sponsors` - 赞助商信息
- `hackathon_sponsors` - 黑客松赞助关系
- `bounties` - 企业悬赏令
- `bounty_submissions` - 悬赏令提交
- `project_legacies` - 项目遗产（归档项目）
- `legacy_team_members` - 遗产项目团队成员
- `inherit_applications` - 继承申请
- `legacy_helpful_marks` - 有帮助标记

## 开发与构建

- 安装依赖：`npm install`
- 构建产物：`npm run build`
- 后端部署：`cd backend && npx edgespark deploy`
