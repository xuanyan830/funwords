# Vercel 部署指南

## 方法一：通过 Vercel CLI 部署（推荐）

### 1. 安装 Vercel CLI

```bash
npm install -g vercel
```

### 2. 登录 Vercel

```bash
vercel login
```

### 3. 部署项目

在项目根目录（funwords）执行：

```bash
cd funwords
vercel
```

### 4. 按提示操作

- 链接到现有项目或创建新项目
- Vercel 会自动检测 Vite 项目
- 确认构建设置：
  - Build Command: `npm run build`
  - Output Directory: `dist`
  - Install Command: `npm install`

### 5. 部署完成

Vercel 会提供一个 URL，例如：`https://funwords-xxx.vercel.app`

---

## 方法二：通过 Vercel 网站部署

### 1. 推送代码到 GitHub

```bash
# 初始化 git 仓库（如果还没有）
cd funwords
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit"

# 推送到 GitHub
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### 2. 在 Vercel 导入项目

1. 访问 [vercel.com](https://vercel.com)
2. 登录或注册账号
3. 点击 "Add New..." → "Project"
4. 导入你的 GitHub 仓库
5. Vercel 会自动检测配置，点击 "Deploy"

### 3. 等待部署完成

通常只需 1-2 分钟，部署完成后会提供访问链接。

---

## 方法三：一键部署（最简单）

直接点击以下按钮（需要先推送到 GitHub）：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FYOUR_USERNAME%2FYOUR_REPO_NAME)

---

## 项目配置说明

项目已经包含 `vercel.json` 配置文件：

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

这个配置确保：
- 使用正确的构建命令
- 输出到正确的目录
- 所有路由都指向 index.html（支持前端路由）

---

## 环境变量（可选）

如果需要配置环境变量，在 Vercel 项目设置中添加：

- 无需额外环境变量（本项目完全前端实现）

---

## 自定义域名（可选）

### 1. 在 Vercel 项目设置中

1. 进入项目 Settings → Domains
2. 添加你的域名
3. 按提示配置 DNS 记录

### 2. DNS 配置

在域名注册商处添加 CNAME 记录：

```
Type: CNAME
Name: www (或你的子域名)
Value: cname.vercel-dns.com
```

---

## 更新部署

### 自动部署

推送到 main 分支后，Vercel 会自动部署

### 手动部署

```bash
vercel --prod
```

---

## 查看部署日志

```bash
vercel logs
```

或访问 Vercel 项目仪表板查看。

---

## 常见问题

### Q: 部署后页面空白？

A: 检查浏览器控制台错误，可能是：
- IndexedDB 在某些浏览器隐私模式下不可用
- 需要使用 HTTPS（Vercel 自动提供）

### Q: 如何设置缓存？

A: Vercel 自动缓存静态资源，无需额外配置。

### Q: 如何限制访问？

A: 在 Vercel 项目设置中添加密码保护（仅付费计划）。

---

## 性能优化

本项目已经优化：
- Tree-shaking 减小包体积
- 代码分割（React.lazy）
- Gzip 压缩
- 静态资源 CDN 加速

Vercel 会自动：
- 全球 CDN 分发
- 自动 HTTP/2
- 边缘缓存

---

## 成本

- **免费计划**：每月 100GB 带宽，足够个人使用
- **Pro 计划**：$20/月，更多功能和带宽

本项目完全在免费计划限制内。

---

## 下一步

部署完成后：

1. ✅ 测试所有功能
2. ✅ 检查移动端适配
3. ✅ 设置自定义域名（可选）
4. ✅ 配置 analytics（可选）
5. ✅ 添加 PWA manifest（未来）

需要帮助？查看 [Vercel 文档](https://vercel.com/docs)
