---
title: "ContactsGroup"
description: "联系人群组。"
source: https://docs.scriptable.app/contactsgroup/
upstreamLastModified: 2024-11-27
upstreamHash: 6bcf98c15ccab6c7f3fd33c96659a92092e8f7db55d1a101728910cc3d4bf111
translationStatus: draft
---

联系人群组。

一个联系人容器可以有多个联系人群组。一个联系人只能属于一个联系人容器，但可以属于零个或多个联系人群组。例如，iCloud 账户只有一个容器，但可以有多个群组。

## identifier

联系人群组的标识符。

_只读。_

```js
identifier: string
```

---

## name

联系人群组的名称。

```js
name: string
```

---

## -new ContactsGroup

构造一个联系人群组。

```js
new ContactsGroup()
```

要将群组添加到通讯录中，你必须使用 `ContactsGroup.add()` 将其排队等待插入。完成对通讯录的更改后，应调用 `Contact.persistChanges()` 以持久化更改。

---

## +all

获取联系人群组。

```js
static all(containers: [ContactsContainer]): Promise<[ContactsGroup]>
```

获取指定容器中的联系人群组。一个群组只能在一个容器中。

### Parameters

**containers**
_[ContactsContainer]_
要从中获取联系人群组的容器。

### Return value

_Promise_
完成时提供联系人群组数组的 Promise。

---

## -addMember

向群组中添加联系人。

```js
addMember(contact: Contact)
```

要持久化更改，应调用 `Contact.persistChanges()`。重要的是联系人已添加到通讯录中。要将联系人添加到通讯录，应在持久化更改之前使用 `Contact.add()` 将其排队等待插入。

### Parameters

**contact**
_Contact_
要添加到群组的联系人。

---

## -removeMember

从群组中移除联系人。

```js
removeMember(contact: Contact)
```

要持久化更改，应调用 `Contact.persistChanges()`。重要的是联系人已添加到通讯录中。要将联系人添加到通讯录，应在持久化更改之前使用 `Contact.add()` 将其排队等待插入。

### Parameters

**contact**
_Contact_
要从群组中移除的联系人。

---

## +add

将联系人群组排队等待添加。

```js
static add(group: ContactsGroup, containerIdentifier: string)
```

创建群组后，你必须将该群组排队等待添加到通讯录中，并调用 `Contact.persistChanges()` 将更改持久化到通讯录。

出于性能考虑，最好批量更改通讯录。因此，你应将所有联系人及联系人群组的更新、插入和删除操作排队，尽可能形成大批量，然后在你希望将更改持久化到通讯录时调用 `Contact.persistChanges()`。

### Parameters

**group**
_ContactsGroup_
要排队等待添加的联系人群组。

**containerIdentifier**
_string_
可选。要将联系人群组添加到的容器标识符。如果指定 null，群组将被添加到默认容器。

---

## +update

将联系人群组的更新排队。

```js
static update(group: ContactsGroup)
```

更新联系人群组的一个或多个属性后，你必须将群组排队等待更新，并调用 `Contact.persistChanges()` 将更改持久化到通讯录。

出于性能考虑，最好批量更改通讯录。因此，你应将所有联系人及联系人群组的更新、插入和删除操作排队，尽可能形成大批量，然后在你希望将更改持久化到通讯录时调用 `Contact.persistChanges()`。

### Parameters

**group**
_ContactsGroup_
要排队等待更新的联系人群组。

---

## +delete

将联系人组群排队等待删除。

```js
static delete(group: ContactsGroup)
```

要删除联系人组群，你必须将群组排队等待删除，并调用 `Contact.persistChanges()` 将更改持久化到通讯录。

出于性能考虑，最好批量更改通讯录。因此，你应将所有联系人及联系人群组的更新、插入和删除操作排队，尽可能形成大批量，然后在你希望将更改持久化到通讯录时调用 `Contact.persistChanges()`。

### Parameters

**group**
_ContactsGroup_
要排队等待删除的联系人群组。

---
