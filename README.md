[![make.fun](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200) [![make.fun rank](https://make.fun/badge/best-flight-game-20261219-1200/mcui4704-dev/dusk-kite-flight-game/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200) [![make.fun reward](https://make.fun/badge/best-flight-game-20261219-1200/mcui4704-dev/dusk-kite-flight-game/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)

# 暮色纸鸢 · Dusk Kite

原创飞行游戏。单文件 HTML/JS，桌面浏览器打开 `index.html` 即可离线运行，
无需网络、无需安装、无外部素材。

## 玩法

- 移动鼠标（或方向键 / WASD）引航纸飞机
- 穿过金环得分，连环越高分越多
- 拾起散落的光点
- 避开乌云：撞上损失一格机体，三格耗尽游戏结束
- 风会周期性上托或下压，提前有提示
- 天空随距离从黎明、正午、黄昏流转到夜幕
- 空格暂停，M 静音（音效由 WebAudio 实时生成）

## 设计

审美遵循 canvas-design skill 的「Chromatic Silence」：色彩即信息系统——
金环=穿过，光点=拾取，乌云=避开；生成式山峦、极简排版、留白。
详见 `DESIGN.md`。
