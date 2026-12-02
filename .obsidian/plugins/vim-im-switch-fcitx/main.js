const { Plugin, MarkdownView, Notice } = require("obsidian");
const { execFile } = require("child_process");

const GDBUS = "/usr/bin/gdbus";
const SERVICE = "org.fcitx.Fcitx5";
const OBJECT_PATH = "/controller";
const INTERFACE = "org.fcitx.Fcitx.Controller1";

const DEFAULT_SETTINGS = {
  enabled: true,
};

module.exports = class VimImSwitchFcitx extends Plugin {
  async onload() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
    this.attached = new WeakSet();
    this.queue = Promise.resolve();
    this.errorNotified = false;

    this.addCommand({
      id: "toggle",
      name: "Toggle automatic fcitx5 switching",
      callback: async () => {
        this.settings.enabled = !this.settings.enabled;
        await this.saveData(this.settings);
        new Notice(
          `Vim IME switch: ${this.settings.enabled ? "on" : "off"}`
        );
      },
    });

    this.app.workspace.onLayoutReady(() => this.attach());
    this.registerEvent(
      this.app.workspace.on("active-leaf-change", () => this.attach())
    );
    this.registerEvent(
      this.app.workspace.on("file-open", () => this.attach())
    );
    this.registerEvent(
      this.app.workspace.on("layout-change", () => this.attach())
    );
  }

  getCm() {
    const view = this.app.workspace.getActiveViewOfType(MarkdownView);
    if (!view) return null;
    return view.editMode?.editor?.cm?.cm || null;
  }

  attach() {
    const cm = this.getCm();
    if (!cm || this.attached.has(cm)) return;
    this.attached.add(cm);

    cm.on("vim-mode-change", (event) => this.onVimMode(event));

    // 未启用 Vim 模式时不做任何切换。
    if (typeof this.app.isVimEnabled === "function" && !this.app.isVimEnabled()) {
      return;
    }

    // 打开笔记时同步一次当前模式。
    // 刚创建的 CodeMirror 实例可能还没初始化 vim state，稍后再试一次。
    const sync = () => {
      const vim = cm.state && cm.state.vim;
      this.onVimMode({ mode: vim && vim.insertMode ? "insert" : "normal" });
    };
    if (cm.state && cm.state.vim) {
      sync();
    } else {
      window.setTimeout(sync, 300);
    }
  }

  onVimMode(event) {
    if (!this.settings.enabled) return;
    const mode = event && event.mode;
    if (!mode) return;

    const insertMode = mode === "insert" || mode === "replace";
    this.enqueue(insertMode ? "Activate" : "Deactivate");
  }

  enqueue(method) {
    this.queue = this.queue
      .then(() => this.callFcitx(method))
      .catch(() => {});
  }

  callFcitx(method) {
    return new Promise((resolve) => {
      execFile(
        GDBUS,
        [
          "call",
          "--session",
          "--dest",
          SERVICE,
          "--object-path",
          OBJECT_PATH,
          "--method",
          `${INTERFACE}.${method}`,
        ],
        { timeout: 2000 },
        (error, stdout, stderr) => {
          if (error && !this.errorNotified) {
            this.errorNotified = true;
            console.warn(
              "[vim-im-switch-fcitx] gdbus failed:",
              error.message,
              stderr
            );
            new Notice(
              "Vim IME switch: cannot reach fcitx5. Check the Flatpak permission.",
              6000
            );
          }
          resolve();
        }
      );
    });
  }
};
