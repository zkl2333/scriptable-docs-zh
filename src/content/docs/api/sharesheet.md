---
title: "ShareSheet"
description: "提供对项目执行的标准活动。"
source: https://docs.scriptable.app/sharesheet/
upstreamLastModified: 2024-11-27
upstreamHash: 1e14a4da8de7a747189590538fc52f2b2f37230e0295a12dd749bd1cdd52c01c
translationStatus: draft
---

提供对项目执行的标准活动。

活动选择器呈现可以对一组项目执行的活动。例如，通过电子邮件或短信发送项目、将项目保存到磁盘或在第三方应用中打开项目。可用的活动因提供的项目类型而异。

## +present

呈现活动选择器。

```js
static present(activityItems: [any]): Promise<{string: any}>
```

呈现一个共享表单，其中包含要共享的项目数组。呈现的表单中包含的活动将根据项目类型而有所不同。

### Parameters

**activityItems**
_[any]_
要对其执行活动的项目。

### Return value

_Promise_
携带一个值（指示执行了哪个活动，如果有的话）的 Promise。Promise 在表单关闭后完成。

---
