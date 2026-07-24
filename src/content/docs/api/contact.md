---
title: "Contact"
description: "通讯录中的联系人。"
source: https://docs.scriptable.app/contact/
upstreamLastModified: 2024-11-27
upstreamHash: 287616b5df5d2e80aaa9205db92e7ed08470d0da9a60783c3eccbd5a1bdc4340
translationStatus: draft
---

通讯录中的联系人。

此类型表示通讯录中的联系人。你可以使用此类型来获取和更新通讯录中的联系人。
如果你在设备上登录了多个账户，则可能有多个来源填充通讯录。来源表示为 `ContactsContainer`。一个联系人只能在一个容器中。CardDAV 账户通常只有一个容器，而 Exchange 账户可能有多个容器。

## identifier

唯一标识设备上的联系人。

_只读。_

```js
identifier: string
```

---

## namePrefix

名称前缀。

```js
namePrefix: string
```

---

## givenName

名字。

```js
givenName: string
```

---

## middleName

中间名。

```js
middleName: string
```

---

## familyName

姓氏。

```js
familyName: string
```

---

## nickname

昵称。

```js
nickname: string
```

---

## birthday

生日。

```js
birthday: Date
```

---

## image

个人资料图片。

```js
image: Image
```

---

## emailAddresses

电子邮件地址。

对象数组，格式如下：

```js
{
"identifier": "UUID-ABC-123",
"label": "Home",
"localizedLabel": "Home",
"value": "my@example.com"
}
```

identifier 唯一标识设备上的电子邮件地址。label 是电子邮件地址的描述，value 存储电子邮件地址本身。

更新此属性时，必须设置要存储在联系人上的整个电子邮件地址数组。数组中的每个值必须包含 "value" 键。其他键是可选的。

```js
emailAddresses: [{string: string}]
```

---

## phoneNumbers

电话号码。

对象数组，格式如下：

```js
{
"identifier": "UUID-ABC-123",
"label": "Home",
"localizedLabel": "Home",
"value": "(111)234-5678"
}
```

identifier 唯一标识设备上的电话号码。label 是电话号码的描述，value 存储电话号码本身。

更新此属性时，必须设置要存储在联系人上的整个电话号码数组。数组中的每个值必须包含 "value" 键。其他键是可选的。

```js
phoneNumbers: [{string: string}]
```

---

## postalAddresses

邮寄地址。

对象数组，格式如下：

```js
{
"identifier": "UUID-ABC-123",
"label": "Home",
"localizedLabel": "Home",
"street": "240  Terry Lane",
"city": "New York",
"state": "New York",
"postalCode": "10001",
"country": "United States of America"
}
```

identifier 唯一标识设备上的邮寄地址。label 是邮寄地址的描述。

更新此属性时，必须设置要存储在联系人上的整个邮寄地址数组。"identifier" 键是可选的。

```js
postalAddresses: [{string: string}]
```

---

## socialProfiles

社交资料。

对象数组，格式如下：

```js
{
"identifier": "UUID-ABC-123",
"label": "Twitter",
"localizedLabel": "Twitter",
"service": "Twitter",
"url": "https://twitter.com/scriptableapp",
"userIdentifier": null,
"username": "scriptableapp"
}
```

identifier 唯一标识设备上的社交资料。label 是社交资料的描述，service 是社交资料的服务名称，URL 包含社交资料的链接，userIdentifier 是社交资料的标识符，username 是社交资料的用户名。

更新此属性时，必须设置要存储在联系人上的整个社交资料数组。"identifier" 键是可选的。

```js
socialProfiles: [{string: string}]
```

---

## note

联系人的备注。

在版本 1.7.5 中已弃用。联系人不再支持备注。

出于安全原因，无法在 Siri、Shortcuts 应用和通知中访问联系人的备注。

从版本 1.7.5 开始，备注不再适用于联系人。

```js
note: string
```

---

## urlAddresses

URL 地址。

更新此属性时，必须设置要存储在联系人上的整个 URL 地址数组。"identifier" 键是可选的。

```js
urlAddresses: [{string: string}]
```

---

## dates

日期。

更新此属性时，必须设置要存储在联系人上的整个日期数组。"identifier" 键是可选的。

```js
dates: [{string: any}]
```

---

## organizationName

与联系人关联的组织名称。

```js
organizationName: string
```

---

## departmentName

与联系人关联的部门名称。

```js
departmentName: string
```

---

## jobTitle

联系人的职位。

```js
jobTitle: string
```

---

## isNamePrefixAvailable

名称前缀是否可用。

_只读。_

如果容器不支持，`namePrefix` 属性可能不可用。在这种情况下，该属性上设置的任何值都将被忽略。

```js
isNamePrefixAvailable: bool
```

---

## isGiveNameAvailable

名字是否可用。

_只读。_

如果容器不支持，`givenName` 属性可能不可用。在这种情况下，该属性上设置的任何值都将被忽略。

```js
isGiveNameAvailable: bool
```

---

## isMiddleNameAvailable

中间名是否可用。

_只读。_

如果容器不支持，`middleName` 属性可能不可用。在这种情况下，该属性上设置的任何值都将被忽略。

```js
isMiddleNameAvailable: bool
```

---

## isFamilyNameAvailable

姓氏是否可用。

_只读。_

如果容器不支持，`familyName` 属性可能不可用。在这种情况下，该属性上设置的任何值都将被忽略。

```js
isFamilyNameAvailable: bool
```

---

## isNicknameAvailable

昵称是否可用。

_只读。_

如果容器不支持，`nickname` 属性可能不可用。在这种情况下，该属性上设置的任何值都将被忽略。

```js
isNicknameAvailable: bool
```

---

## isBirthdayAvailable

生日是否可用。

_只读。_

如果容器不支持，`birthday` 属性可能不可用。在这种情况下，该属性上设置的任何值都将被忽略。

```js
isBirthdayAvailable: bool
```

---

## isEmailAddressesAvailable

电子邮件地址是否可用。

_只读。_

如果容器不支持，`emailAddresses` 属性可能不可用。在这种情况下，该属性上设置的任何值都将被忽略。

```js
isEmailAddressesAvailable: bool
```

---

## isPhoneNumbersAvailable

电话号码是否可用。

_只读。_

如果容器不支持，`phoneNumbers` 属性可能不可用。在这种情况下，该属性上设置的任何值都将被忽略。

```js
isPhoneNumbersAvailable: bool
```

---

## isPostalAddressesAvailable

邮寄地址是否可用。

_只读。_

如果容器不支持，`postalAddresses` 属性可能不可用。在这种情况下，该属性上设置的任何值都将被忽略。

```js
isPostalAddressesAvailable: bool
```

---

## isSocialProfilesAvailable

社交资料是否可用。

_只读。_

如果容器不支持，`socialProfiles` 属性可能不可用。在这种情况下，该属性上设置的任何值都将被忽略。

```js
isSocialProfilesAvailable: bool
```

---

## isImageAvailable

图片是否可用。

_只读。_

如果容器不支持，`image` 属性可能不可用。在这种情况下，该属性上设置的任何值都将被忽略。

```js
isImageAvailable: bool
```

---

## isNoteAvailable

备注是否可用。

_只读。_

在版本 1.7.5 中已弃用。联系人不再支持备注。

如果容器不支持，`note` 属性可能不可用。在这种情况下，该属性上设置的任何值都将被忽略。

从版本 1.7.5 开始，备注不再适用于联系人。

```js
isNoteAvailable: bool
```

---

## isURLAddressesAvailable

URL 地址是否可用。

_只读。_

如果容器不支持，`urlAddresses` 属性可能不可用。在这种情况下，该属性上设置的任何值都将被忽略。

```js
isURLAddressesAvailable: bool
```

---

## isOrganizationNameAvailable

组织名称是否可用。

_只读。_

如果容器不支持，`organizationName` 属性可能不可用。在这种情况下，该属性上设置的任何值都将被忽略。

```js
isOrganizationNameAvailable: bool
```

---

## isDepartmentNameAvailable

部门名称是否可用。

_只读。_

如果容器不支持，`departmentName` 属性可能不可用。在这种情况下，该属性上设置的任何值都将被忽略。

```js
isDepartmentNameAvailable: bool
```

---

## isJobTitleAvailable

职位是否可用。

_只读。_

如果容器不支持，`jobTitle` 属性可能不可用。在这种情况下，该属性上设置的任何值都将被忽略。

```js
isJobTitleAvailable: bool
```

---

## isDatesAvailable

日期是否可用。

_只读。_

如果容器不支持，`date` 属性可能不可用。在这种情况下，该属性上设置的任何值都将被忽略。

```js
isDatesAvailable: bool
```

---

## -new Contact

构造一个联系人。

```js
new Contact()
```

要将联系人添加到通讯录中，你必须使用 `Contact.add()` 将其排队等待插入。完成对通讯录的更改后，应调用 `Contact.persistChanges()` 以持久化更改。

---

## +all

获取联系人。

```js
static all(containers: [ContactsContainer]): Promise<[Contact]>
```

获取指定容器中的联系人。一个联系人只能在一个容器中。

### Parameters

**containers**
_[ContactsContainer]_
要从中获取联系人的容器。

### Return value

_Promise_
完成时提供联系人数组的 Promise。

---

## +inGroups

获取群组中的联系人。

```js
static inGroups(groups: [ContactsGroup]): Promise<[Contact]>
```

获取指定联系人群组中的联系人。一个联系人可以属于多个群组。

### Parameters

**groups**
_[ContactsGroup]_
要从中获取联系人的群组。

### Return value

_Promise_
完成时提供联系人数组的 Promise。

---

## +add

将联系人排队等待添加。

```js
static add(contact: Contact, containerIdentifier: string)
```

创建联系人后，你必须将该联系人排队等待添加到通讯录中，并调用 `Contact.persistChanges()` 将更改持久化到通讯录。

出于性能考虑，最好批量更改通讯录。因此，你应将所有联系人及联系人群组的更新、插入和删除操作排队，尽可能形成大批量，然后在你希望将更改持久化到通讯录时调用 `Contact.persistChanges()`。

### Parameters

**contact**
_Contact_
要排队等待添加的联系人。

**containerIdentifier**
_string_
可选。要将联系人添加到的容器标识符。如果指定 null，联系人将被添加到默认容器。

---

## +update

将联系人的更新排队。

```js
static update(contact: Contact)
```

更新联系人的一个或多个属性后，你必须将联系人排队等待更新，并调用 `Contact.persistChanges()` 将更改持久化到通讯录。

出于性能考虑，最好批量更改通讯录。因此，你应将所有联系人及联系人群组的更新、插入和删除操作排队，尽可能形成大批量，然后在你希望将更改持久化到通讯录时调用 `Contact.persistChanges()`。

### Parameters

**contact**
_Contact_
要排队等待更新的联系人。

---

## +delete

将联系人排队等待删除。

```js
static delete(contact: Contact)
```

要删除联系人，你必须将联系人排队等待删除，并调用 `Contact.persistChanges()` 将更改持久化到通讯录。

出于性能考虑，最好批量更改通讯录。因此，你应将所有联系人及联系人群组的更新、插入和删除操作排队，尽可能形成大批量，然后在你希望将更改持久化到通讯录时调用 `Contact.persistChanges()`。

### Parameters

**contact**
_Contact_
要排队等待删除的联系人。

---

## +persistChanges

将排队的更改持久化到通讯录。

```js
static persistChanges(): Promise
```

调用此函数以持久化通过 `Contact.add()`、`Contact.update()` 和 `Contact.delete()` 排队的更改。

出于性能考虑，最好批量更改通讯录。因此，你应将所有联系人及联系人群组的更新、插入和删除操作排队，尽可能形成大批量，然后在你希望将更改持久化到通讯录时调用 `Contact.persistChanges()`。

### Return value

_Promise_
更改持久化后完成的 Promise。Promise 不携带任何值。

---
