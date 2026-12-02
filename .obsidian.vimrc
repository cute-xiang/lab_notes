" ============================================================
" Obsidian 版 Colemak-DH 键位
" 对应 ~/.config/nvim/lua/config/keymaps.lua
"
" 文件位置：Lab_st/.obsidian.vimrc
" 前置条件：
"   - 设置 → 编辑器 → Vim 键位绑定（已开启）
"   - 已安装并启用 Vimrc Support 插件
"
" 说明：noremap 影响 normal / visual / operator-pending，
"       不影响 insert，所以插入模式打字正常。
" ============================================================

" 可选：让 yank 走系统剪贴板（和 Neovim 的 unnamedplus 一致）
set clipboard=unnamed

" ---------- 移动：normal / visual / operator-pending ----------
noremap m h
noremap n j
noremap e k
noremap u w
noremap l $
noremap j ^
noremap k gg
noremap h G
noremap ' e
noremap , n

" 上一个词：normal / operator-pending
" visual 里的 y 保留为 yank
nnoremap y b
onoremap y b

" 右：normal / visual
" operator-pending 的 i 保留给 inner text object（diw 等）
nnoremap i l
vnoremap i l

" ---------- 操作符 ----------
noremap g d
noremap s c
nnoremap a y
nnoremap Y yy

" ---------- 编辑命令（normal） ----------
nnoremap t i
nnoremap T a
nnoremap r p
nnoremap f u
nnoremap p x
nnoremap b v
nnoremap w .
nnoremap v J
nnoremap z r
nnoremap d >>
nnoremap c <<
nnoremap x ~
nnoremap ; :
