---
title: "ContactsContainer"
description: "联系人集合。"
source: https://docs.scriptable.app/contactscontainer/
upstreamLastModified: 2024-11-27
upstreamHash: af25acb04f4841e779a57cfdefffb25ac5e5b15e64b7f1cee9bae2a5a827714d
translationStatus: draft
---

联系人集合。

如果你在设备上登录了多个账户，则可能有多个联系人容器。一个联系人只能在一个容器中。CardDAV 账户通常只有一个容器，而 Exchange 账户可能有多个容器。一个容器可以有多个群组。虽然单个联系人只能属于一个容器，但一个联系人可以属于多个群组。

## identifier

联系人容器的标识符。

_只读。_

```js
identifier: string
```

---

## name

联系人容器的名称。

_只读。_

```js
name: string
```

---

## +default

获取默认联系人容器。

```js
static default(): Promise<ContactsContainer>
```

### Return value

_Promise_
完成时提供默认联系人容器的 Promise。

---

## +all

获取所有联系人容器。

```js
static all(): Promise<[ContactsContainer]>
```

### Return value

_Promise_
完成时提供所有联系人容器的 Promise。

---

## +withIdentifier

获取一个联系人容器。

```js
static withIdentifier(identifier: string): Promise<ContactsContainer>
```

### Parameters

**identifier**
_string_
要获取的联系人容器的标识符。

### Return value

_Promise_
完成时提供联系人容器的 Promise。

---
