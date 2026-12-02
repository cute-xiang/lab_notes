# Vim IM Switch (fcitx5)

本地小插件：在 Obsidian 的 Vim 模式下自动切换 fcitx5 输入法。

- normal / visual：`Deactivate` → 英文 `keyboard-us`
- insert / replace：`Activate` → 恢复之前的输入法（通常是拼音）

## 依赖

Obsidian 以 Flatpak 运行时，沙箱默认看不到宿主机的 fcitx5 D-Bus 服务。
需要给 Obsidian 加一个很小的会话总线权限：

```bash
flatpak override --user --talk-name=org.fcitx.Fcitx5 md.obsidian.Obsidian
```

加完后必须**完全退出并重新启动** Obsidian，Flatpak 权限才会生效：

```bash
flatpak kill md.obsidian.Obsidian
flatpak run md.obsidian.Obsidian
```

`obsidian restart` 只是在原沙箱里重启 Electron，不会重新应用 Flatpak 权限。

## 开关

命令面板里执行：

`Vim IM Switch (fcitx5): Toggle automatic fcitx5 switching`

## 卸载 / 恢复权限

删除本目录，并从 `community-plugins.json` 移除 `vim-im-switch-fcitx`。

如果不再需要权限：

```bash
flatpak override --user --no-talk-name=org.fcitx.Fcitx5 md.obsidian.Obsidian
```
