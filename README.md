# spine-editor-preview

在 **Cocos Creator 3.8.x** 场景编辑器中播放 Spine 动画的编辑器扩展。

> **兼容性：本插件只支持 Cocos Creator 3.8.x。**  
> 不支持 3.7 及更早版本，也不支持 3.9 / 4.x。

## 功能

Cocos Creator 默认会在编辑模式下暂停 Spine 播放。本扩展会在场景进程中：

- 取消 `sp.Skeleton` 的暂停状态
- 保持编辑器场景持续 tick / 重绘
- 让场景中的 Spine 动画在编辑器里直接播放，便于预览

## 安装

1. 将本仓库放到项目的 `extensions/spine-editor-preview` 目录，或放到全局扩展目录。
2. 打开 Cocos Creator 3.8.x。
3. 菜单 **扩展 → 扩展管理器**，启用 `spine-editor-preview`。
4. 重新打开场景后，场景中的 Spine 动画会在编辑器中播放。

项目扩展示例路径：

```text
YourProject/
  extensions/
    spine-editor-preview/
      package.json
      main.js
      scene.js
      README.md
```

## 目录说明

| 文件 | 说明 |
| --- | --- |
| `package.json` | 扩展清单，声明场景脚本入口 |
| `main.js` | 主进程入口 |
| `scene.js` | 场景进程脚本，负责在编辑器中驱动 Spine 播放 |

## 使用说明

启用扩展后无需额外配置。打开包含 `sp.Skeleton` 的场景或预制体，动画会在编辑器中自动播放。

若未播放，可尝试：

1. 确认 Creator 版本为 **3.8.x**
2. 在扩展管理器中禁用再启用本扩展
3. 重新打开当前场景

## License

MIT
