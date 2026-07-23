---
title: "Message"
source: https://docs.scriptable.app/message/
upstreamLastModified: 2024-11-27
upstreamHash: d7ae6fe3db8374ca7a261fda43e0253e59abaaab4ca1ac69dd6332b9c006abcb
translationStatus: source
---
Sends a message.

Presents UI for sending a message.

## recipients

Recipients of the message.

Array of recipients to send the message to. Elements in the array should be phone numbers. You will have a chance to modify this before the message is sent.

```js
recipients: [string]
```

---

## body

Body of the message.

Body of the message to send. You will have a chance to modify this before the message is sent.

```js
body: string
```

---

## -new Message

Constructs a message.

```js
new Message()
```

Constructs a message to be sent either as a text message or an iMessage.

---

## -send

Send the message.

```js
send(): Promise
```

Presents a screen from which the message can be sent. The message will not be sent until you have confirmed it from the presented screen.

### Return value

_Promise_
Promise that is fulfilled when the message have been sent.

---

## -addImageAttachment

Adds an image attachment to the message.

```js
addImageAttachment(image: Image)
```

### Parameters

**image**
_Image_
Image to add to the message.

---

## -addFileAttachment

Adds a file attachment to the message.

```js
addFileAttachment(filePath: string)
```

### Parameters

**filePath**
_string_
Path of file to add to the message.

---

## -addDataAttachment

Adds a data attachment to the message.

```js
addDataAttachment(data: Data, uti: string, filename: string)
```

When adding a data attachment to the message, you are responsible for providing a valid Uniform Type Identifier and filename. It is advised to use `addImageAttachment` and `addFileAttachment` whenever possible.

### Parameters

**data**
_Data_
Data representation of file to add to the message.

**uti**
_string_
UTI of file represented by the data.

**filename**
_string_
Name of the file represented by the data.

---
