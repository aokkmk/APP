# DriftLog App

一个基于 Expo + React Native + TypeScript 的城市漂流任务 App。

## 已整理为可运行结构

- `app/`：Expo Router 路由入口
  - `app/_layout.tsx`
  - `app/(tabs)/home.tsx` / `map.tsx` / `journal.tsx` / `profile.tsx`
  - `app/trip/[tripId].tsx`
- `src/components/`：UI 组件
- `src/data/`：城市与徽章配置
- `src/lib/`：任务生成、定位、媒体、导出、工具
- `src/store/DriftLogContext.tsx`：全局状态与业务动作
- `src/types/`：类型定义

## 功能

- 城市选择 + 难度选择 + 任务生成
- 任务打卡（照片 + 至少 100 字日记）
- 隐藏地点逐步解锁
- 旅程结束后导出 PDF 漂流日记
- 免费版 / 月订阅 / 年订阅权限切换（MVP）

## 本地运行

```bash
npm install --legacy-peer-deps
npm run start
```

## 在 SV（服务器）上运行

### 1) 安装依赖

```bash
npm install --legacy-peer-deps
```

### 2) 启动服务

```bash
npm run start:sv
```

该命令等价于：

```bash
npx expo start --host 0.0.0.0 --port 8081
```

### 3) 手机连接

- 在同一网络中打开 Expo Go
- 输入：`exp://<SV服务器IP>:8081`

如果网络隔离，可用 SSH 端口转发到本机。

## 说明

如果你的环境安装出现依赖冲突，优先使用 `--legacy-peer-deps`。
