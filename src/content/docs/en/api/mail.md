---
title: "Mail"
source: https://docs.scriptable.app/mail/
upstreamLastModified: 2024-11-27
upstreamHash: c22a2c392401ac01c9d2ec6435ba78f7047375b3003206cf5a680b3f69973b58
translationStatus: source
---
Sends a mail.

Presents UI for sending a mail.

## toRecipients

Recipients of the mail.

Array of recipients to send the mail to. Elements in the array should be e-mail addresses. You will have a chance to modify this before the mail is sent.

```js
toRecipients: [string]
```

---

## ccRecipients

Recipients to set CC on the mail.

Array of recipients to set as CC on the mail. Elements in the array should be e-mail addresses. You will have a chance to modify this before the mail is sent.

```js
ccRecipients: [string]
```

---

## bccRecipients

Recipients to set BCC on the mail.

Array of recipients to set as BCC on the mail. Elements in the array should be e-mail addresses. You will have a chance to modify this before the mail is sent.

```js
bccRecipients: [string]
```

---

## subject

Subject of the mail.

Subject of the mail to send. You will have a chance to modify this before the mail is sent.

```js
subject: string
```

---

## body

Body of the mail.

Body of the mail to send. You will have a chance to modify this before the mail is sent.

```js
body: string
```

---

## isBodyHTML

Whether body is HTML.

Set to true if the body of the mail is HTML. Defaults to false.

```js
isBodyHTML: bool
```

---

## preferredSendingEmailAddress

Preferred email address to use in the from field.

Sets the preferred email addressed to use when sending the mail. If no account with the preferred email address is set up, the default email address is used.

```js
preferredSendingEmailAddress: string
```

---

## -new Mail

Constructs a mail.

```js
new Mail()
```

---

## -send

Send the mail.

```js
send(): Promise
```

Presents a screen from which the mail can be sent. The mail will not be sent until you have confirmed it from the presented screen.

### Return value

_Promise_
Promise that is fulfilled when the mail have been sent or saved.

---

## -addImageAttachment

Adds an image attachment to the mail.

```js
addImageAttachment(image: Image)
```

### Parameters

**image**
_Image_
Image to add to the mail.

---

## -addFileAttachment

Adds a file attachment to the mail.

```js
addFileAttachment(filePath: string)
```

### Parameters

**filePath**
_string_
Path of file to add to the mail.

---

## -addDataAttachment

Adds a data attachment to the mail.

```js
addDataAttachment(data: Data, mimeType: string, filename: string)
```

When adding a data attachment to the mail, you are responsible for providing a valid MIME type and filename. It is advised to use `addImageAttachment` and `addFileAttachment` whenever possible.

### Parameters

**data**
_Data_
Data representation of file to add to the mail.

**mimeType**
_string_
MIME type of file represented by the data.

**filename**
_string_
Name of the file represented by the data.

---
