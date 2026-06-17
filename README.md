# 提示词收藏库

一个部署在 GitHub Pages 上的静态提示词展示网站。无需后台，通过编辑 JSON 文件手动维护提示词内容。

## 在线预览

部署后访问：`https://<你的用户名>.github.io/prompt/`

## 本地开发

```bash
npm install
npm run dev
```

浏览器打开 http://localhost:5173 即可预览。

## 添加新提示词

### 1. 准备媒体资源（可选）

将封面图片或演示视频放到 `public/assets/prompts/` 目录，例如：

```
public/assets/prompts/my-cover.jpg
public/assets/prompts/demo.mp4
```

也支持使用外链 URL（如 Unsplash 图片）。

### 2. 编辑数据文件

打开 `public/data/prompts.json`，在数组末尾追加一条记录：

```json
{
  "id": "unique-id",
  "title": "提示词标题",
  "category": "分类名称",
  "media": {
    "type": "image",
    "src": "/assets/prompts/my-cover.jpg"
  },
  "prompt": "完整的提示词内容..."
}
```

**视频示例：**

```json
{
  "id": "video-demo",
  "title": "视频示例",
  "category": "视频",
  "media": {
    "type": "video",
    "src": "/assets/prompts/demo.mp4",
    "poster": "/assets/prompts/demo-poster.jpg"
  },
  "prompt": "提示词内容..."
}
```

字段说明：

| 字段 | 说明 |
|------|------|
| `id` | 唯一标识，英文短横线格式 |
| `title` | 卡片标题 |
| `category` | 分类，会自动出现在筛选栏 |
| `media.type` | `image` 或 `video` |
| `media.src` | 图片/视频路径或 URL |
| `media.poster` | 视频封面（可选） |
| `prompt` | 提示词正文，支持换行 |

### 3. 部署

```bash
git add .
git commit -m "add new prompt"
git push
```

推送后 GitHub Actions 会自动构建并部署到 `gh-pages` 分支。

## 部署到 GitHub Pages

### 首次部署

```bash
git init
git add .
git commit -m "init prompt collection site"
gh repo create prompt --public --source=. --push
```

然后在 GitHub 仓库 **Settings → Pages** 中：

- Source 选择 **Deploy from a branch**
- Branch 选择 **gh-pages**，目录选 **/ (root)**

### 修改仓库名

如果 GitHub 仓库名不是 `prompt`，需要同步修改 `vite.config.ts` 中的 `base` 路径：

```ts
export default defineConfig({
  base: '/你的仓库名/',
})
```

## 技术栈

- [Vite](https://vitejs.dev) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- GitHub Actions 自动部署

## 项目结构

```
├── public/
│   ├── data/prompts.json      ← 提示词数据（主要编辑此文件）
│   └── assets/prompts/        ← 媒体资源
├── src/
│   ├── components/            ← 卡片与筛选组件
│   ├── styles/main.css        ← 样式
│   └── main.ts                ← 入口
└── .github/workflows/deploy.yml
```
