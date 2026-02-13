# GitHub MCP 安装指南

你的 `~/.cursor/mcp.json` 中已有 GitHub MCP 配置，但需要完成以下步骤才能正常使用。

## 方式一：Remote Server（推荐，无需 Docker）

1. 打开 `~/.cursor/mcp.json`
2. 将 `"GitHub"` 配置替换为以下内容（注意改为小写 `"github"`）：

```json
"github": {
  "url": "https://api.githubcopilot.com/mcp/",
  "headers": {
    "Authorization": "Bearer YOUR_GITHUB_PAT"
  }
}
```

3. 创建 GitHub Personal Access Token：
   - 访问 https://github.com/settings/personal-access-tokens/new
   - 勾选需要的权限（如 `repo`、`read:org` 等）
   - 生成后复制 token

4. 将 `YOUR_GITHUB_PAT` 替换为你的实际 token

5. 保存文件，**完全重启 Cursor**

**要求**：Cursor v0.48.0+，支持 Streamable HTTP

---

## 方式二：使用 Docker（本地服务器）

如果你已安装 Docker，可保留现有配置，只需：

1. 打开 `~/.cursor/mcp.json`
2. 将 `"在这里填入你的_GitHub_Personal_Access_Token"` 替换为你的实际 GitHub PAT
3. 确保 Docker Desktop 正在运行
4. 保存并重启 Cursor

---

## 验证安装

1. 完全重启 Cursor
2. 打开 **Settings → Tools & Integrations → MCP Tools**，确认 github 旁有绿色圆点
3. 在 Composer 中测试：输入「List my GitHub repositories」

## 一键安装链接

也可以使用 Cursor 官方安装链接：

- Remote: https://cursor.com/en/install-mcp?name=github&config=eyJ1cmwiOiJodHRwczovL2FwaS5naXRodWJjb3BpbG90LmNvbS9tY3AvIiwiaGVhZGVycyI6eyJBdXRob3JpemF0aW9uIjoiQmVhcmVyIFlPVVJfR0lUSFVCX1BBVCJ9fQ%3D%3D
