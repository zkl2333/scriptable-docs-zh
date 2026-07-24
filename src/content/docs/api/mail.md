---
title: "Mail"
description: "发送邮件。"
source: https://docs.scriptable.app/mail/
upstreamLastModified: 2024-11-27
upstreamHash: c22a2c392401ac01c9d2ec6435ba78f7047375b3003206cf5a680b3f69973b58
translationStatus: draft
---

发送邮件。

呈现用于发送邮件的用户界面。

## toRecipients

邮件的收件人。

要发送邮件的收件人数组。数组中的元素应为电子邮件地址。在邮件发送之前，你将有机会修改此内容。

```js
toRecipients: [string]
```

---

## ccRecipients

邮件的抄送收件人。

要设置为邮件抄送的收件人数组。数组中的元素应为电子邮件地址。在邮件发送之前，你将有机会修改此内容。

```js
ccRecipients: [string]
```

---

## bccRecipients

邮件的密送收件人。

要设置为邮件密送的收件人数组。数组中的元素应为电子邮件地址。在邮件发送之前，你将有机会修改此内容。

```js
bccRecipients: [string]
```

---

## subject

邮件的主题。

要发送邮件的主题。在邮件发送之前，你将有机会修改此内容。

```js
subject: string
```

---

## body

邮件的正文。

要发送邮件的正文。在邮件发送之前，你将有机会修改此内容。

```js
body: string
```

---

## isBodyHTML

正文是否为 HTML。

如果邮件正文是 HTML，则设置为 true。默认为 false。

```js
isBodyHTML: bool
```

---

## preferredSendingEmailAddress

在发件人字段中使用的首选电子邮件地址。

设置发送邮件时使用的首选电子邮件地址。如果未设置具有该首选电子邮件地址的账户，则使用默认电子邮件地址。

```js
preferredSendingEmailAddress: string
```

---

## -new Mail

构造一封邮件。

```js
new Mail()
```

---

## -send

发送邮件。

```js
send(): Promise
```

呈现一个可以从中发送邮件的屏幕。在你从呈现的屏幕确认之前，邮件不会被发送。

### Return value

_Promise_
邮件已发送或保存后完成的 Promise。

---

## -addImageAttachment

向邮件添加图像附件。

```js
addImageAttachment(image: Image)
```

### Parameters

**image**
_Image_
要添加到邮件的图像。

---

## -addFileAttachment

向邮件添加文件附件。

```js
addFileAttachment(filePath: string)
```

### Parameters

**filePath**
_string_
要添加到邮件的文件路径。

---

## -addDataAttachment

向邮件添加数据附件。

```js
addDataAttachment(data: Data, mimeType: string, filename: string)
```

向邮件添加数据附件时，你需要负责提供有效的 MIME 类型和文件名。建议尽可能使用 `addImageAttachment` 和 `addFileAttachment`。

### Parameters

**data**
_Data_
要添加到邮件的文件数据表示。

**mimeType**
_string_
数据所表示文件的 MIME 类型。

**filename**
_string_
数据所表示文件的名称。

---
