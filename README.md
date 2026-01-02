# FunWords - 高考趣味背单词

一个采用魂斗罗像素风格的高考英语单词记忆游戏，让背单词变得有趣！

## 功能特性

- **多种题型**：选择题（英文→中文）、拼写题（中文→英文）、听音选词
- **游戏化学习**：
  - 生命值机制（3条命）
  - 连击奖励系统
  - 分数和最高分记录
  - 像素奖牌评级（S/A/B/C）
- **像素风格设计**：
  - 8-bit 复古字体（Press Start 2P）
  - 像素边框和按钮
  - 扫描线滤镜效果
  - 像素音效反馈
- **本地存储**：
  - 使用 IndexedDB 存储单词和学习进度
  - 纯前端实现，无需服务器
  - 支持离线使用

## 技术栈

- React 18 + TypeScript
- Vite（构建工具）
- Tailwind CSS（样式框架）
- IndexedDB（本地数据库）
- Web Audio API（音效生成）
- Web Speech API（语音合成）

## 安装和运行

### 开发模式

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

访问 http://localhost:5173 查看应用

### 生产构建

```bash
# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 游戏规则

1. 每轮游戏包含 10 道题目
2. 答对 +1 分，答错 -1 分
3. 初始 3 条生命，答错扣 1 条
4. 连续答对 3 题 → 显示像素特效
5. 连续答对 5 题 → 获得额外生命
6. 拼写题有 2 次提示机会（显示首字母和字母数）
7. 生命归零或完成所有题目后游戏结束

## 项目结构

```
funwords/
├── src/
│   ├── components/       # React 组件
│   │   ├── HomePage.tsx      # 首页
│   │   ├── GamePage.tsx      # 游戏页面
│   │   └── ResultPage.tsx    # 结算页面
│   ├── data/            # 数据文件
│   │   └── words.ts          # 单词数据
│   ├── types/           # TypeScript 类型定义
│   │   └── game.ts           # 游戏相关类型
│   ├── utils/           # 工具函数
│   │   ├── db.ts             # IndexedDB 操作
│   │   └── questionGenerator.ts  # 题目生成
│   ├── App.tsx          # 主应用组件
│   ├── index.css        # 全局样式
│   └── main.tsx         # 应用入口
├── public/              # 静态资源
├── index.html           # HTML 模板
├── tailwind.config.js   # Tailwind 配置
├── tsconfig.json        # TypeScript 配置
└── vite.config.ts       # Vite 配置
```

## 浏览器支持

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

需要支持以下 API：
- IndexedDB
- Web Audio API
- Web Speech API（语音合成）

## 未来改进

- [ ] 添加更多单词数据（完整高考3500词）
- [ ] 实现单词本和收藏功能
- [ ] 添加学习统计和图表
- [ ] 支持自定义词库
- [ ] 添加成就系统
- [ ] 实现 PWA 支持（可安装到桌面）
- [ ] 添加多人对战模式

## License

MIT

