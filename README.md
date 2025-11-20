# PixelForge AI 🛡️🗡️

PixelForge AI 是一个基于 **Google Gemini Imagen** 模型的复古像素艺术生成工具。它可以帮助独立游戏开发者和设计师在几秒钟内创建高质量的游戏资产，包括角色精灵、UI 组件、图标和背景纹理。

## ✨ 主要功能

*   **多类型资产生成**：
    *   👾 **精灵 (Sprites)**：角色、怪物、道具等独立物体。
    *   🖼️ **UI 框架 (UI Frames)**：适用于对话框或窗口的 9-slice 风格边框。
    *   🖱️ **UI 按钮 (Buttons)**：各种风格的游戏交互按钮和横幅。
    *   📦 **图标集 (Icon Sets)**：生成 4 个一组的物品栏图标网格。
    *   🧱 **背景 (Backgrounds)**：无缝可平铺的游戏背景纹理。
*   **多种复古风格**：支持 NES (8-bit)、SNES (16-bit)、Gameboy (绿屏单色)、赛博朋克、奇幻 RPG 等风格。
*   **本地资产库**：生成的资产会自动保存在本地浏览器缓存中，支持查看、下载和删除。

## 🚀 快速开始

### 前置要求

1.  **Google Gemini API Key**：你需要一个有效的 API 密钥。请访问 [Google AI Studio](https://aistudio.google.com/) 获取。
2.  **Node.js 环境**：建议使用最新版本的 Node.js。

### 安装与配置

1.  **获取代码**：
    下载或克隆本项目代码。

2.  **配置 API 密钥**：
    本项目使用 `@google/genai` SDK。代码中通过 `process.env.API_KEY` 读取密钥。
    *   如果你在本地开发 (使用 Vite/Next.js 等)，请在根目录创建 `.env` 文件并添加：
        ```env
        API_KEY=你的_API_KEY_粘贴在这里
        ```
    *   *注意：请确保不要将包含 API Key 的代码提交到公开仓库。*

3.  **安装依赖**：
    ```bash
    npm install
    ```

4.  **启动应用**：
    ```bash
    npm start
    # 或
    npm run dev
    ```

## 🎮 使用指南

### 1. 填写描述 (Asset Description)
在输入框中用自然语言描述你想要生成的资产。
*   *示例*："A heavy iron shield with battle damage" (一面有战损的重铁盾)
*   *示例*："Main menu window with gold borders" (金边的游戏主菜单窗口)

### 2. 选择资产类型 (Asset Type)
点击对应的分类卡片：
*   **Sprite**: 默认选项，用于生成角色或物体。会自动去除背景（纯色背景方便抠图）。
*   **UI Frame**: 生成中间留空的窗口框，适合做文本框背景。
*   **Button**: 生成长条形或矩形的按钮。
*   **Icon Set**: 生成一张包含 4 个相关图标的图片。
*   **Background**: 生成充满画面的纹理图案。

### 3. 选择艺术风格 (Art Style)
在右侧列表中选择像素风格。
*   **8-bit NES**: 颜色受限，更复古。
*   **16-bit SNES**: 颜色丰富，细节更多。
*   **Gameboy**: 经典的四色绿调。
*   **Fantasy RPG**: 适合中世纪奇幻风格的 UI。

### 4. 生成 (Generate)
点击 "GENERATE ASSET" 按钮。生成过程通常需要几秒钟。

### 5. 保存与管理
*   生成的图片会显示在下方的 "Inventory" (库存) 中。
*   鼠标悬停在图片上，点击 **下载图标** 保存 PNG 文件到本地。
*   点击 **垃圾桶图标** 删除不满意的资产。

## 🛠️ 技术栈

*   **React 19**: 前端框架
*   **Tailwind CSS**: 样式引擎
*   **Google GenAI SDK**: AI 模型交互 (Imagen 3)
*   **Google Fonts**: 使用 'VT323' 字体打造像素风体验

---
*Designed for Game Developers*
