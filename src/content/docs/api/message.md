---
title: "Message"
description: "发送消息。"
source: https://docs.scriptable.app/message/
upstreamLastModified: 2024-11-27
upstreamHash: d7ae6fe3db8374ca7a261fda43e0253e59abaaab4ca1ac69dd6332b9c006abcb
translationStatus: draft
---

发送消息。

呈现用于发送消息的用户界面。

## recipients

消息的收件人。

要发送消息的收件人数组。数组中的元素应为电话号码。在消息发送之前，你将有机会修改此内容。

```js
recipients: [string]
```

---

## body

消息的正文。

要发送消息的正文。在消息发送之前，你将有机会修改此内容。

```js
body: string
```

---

## -new Message

构造一条消息。

```js
new Message()
```

构造一条要作为短信或 iMessage 发送的消息。

---

## -send

发送消息。

```js
send(): Promise
```

呈现一个可以从中发送消息的屏幕。在你从呈现的屏幕确认之前，消息不会被发送。

### Return value

_Promise_
消息已发送后完成的 Promise。

---

## -addImageAttachment

向消息添加图像附件。

```js
addImageAttachment(image: Image)
```

### Parameters

**image**
_Image_
要添加到消息的图像。

---

## -addFileAttachment

向消息添加文件附件。

```js
addFileAttachment(filePath: string)
```

### Parameters

**filePath**
_string_
要添加到消息的文件路径。

---

## -addDataAttachment

向消息添加数据附件。

```js
addDataAttachment(data: Data, uti: string, filename: string)
```

向消息添加数据附件时，你需要负责提供有效的统一类型标识符（UTI）和文件名。建议尽可能使用 `addImageAttachment` 和 `addFileAttachment`。

### Parameters

**data**
_Data_
要添加到消息的文件数据表示。

**uti**
_string_
数据所表示文件的 UTI。

**filename**
_string_
数据所表示文件的名称。

---
