# DriftLog PRD 映射说明

## P0：城市漂流任务

已实现：
- 进入首页后选择城市与难度
- 免费版生成 3 个任务
- 订阅版生成 5-8 个任务
- 每个城市都有独立隐藏点与专项任务模板

对应代码：
- `src/lib/taskEngine.ts`
- `src/data/cities.ts`
- `app/(tabs)/home.tsx`

## P0：任务完成打卡

已实现：
- 任务详情弹层
- 照片上传（拍照 / 相册）
- 至少 100 字的日记文本校验
- 完成后自动解锁隐藏地点与徽章

对应代码：
- `app/trip/[tripId].tsx`
- `src/lib/media.ts`
- `src/store/DriftLogContext.tsx`

## P0：漂流日记生成

已实现：
- 完成旅程后在“日记”页导出 PDF
- 自动汇总任务、照片、文字与徽章

对应代码：
- `src/lib/journal.ts`
- `app/(tabs)/journal.tsx`

## P1：城市隐藏地图

已实现：
- 地图页显示隐藏地点
- 完成任务后逐步点亮
- 未解锁地点保持灰色状态

对应代码：
- `app/(tabs)/map.tsx`

## 商业模式与订阅

已做 MVP 预留：
- 免费版 / 月订阅 / 年订阅计划切换
- 任务数量差异和权限提示已接入

后续待接：
- 真实支付
- 服务端订阅校验
- 账号同步

对应代码：
- `app/(tabs)/profile.tsx`
- `src/store/DriftLogContext.tsx`

## 暂未落地但已留接口/扩展位

- 好友协作任务
- 商家合作任务包
- 服务端 AI 任务生成
- 城市官方任务包管理后台
