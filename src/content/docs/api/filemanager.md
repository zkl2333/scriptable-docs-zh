---
title: "FileManager"
description: "读写磁盘上的文件。"
source: https://docs.scriptable.app/filemanager/
upstreamLastModified: 2024-11-27
upstreamHash: d2941942b9a7312bcd58e2c63469b6c73bb977c63b4271106ef91a92f8a4ce69
translationStatus: draft
---

读写磁盘上的文件。

FileManager 允许你读取存储在磁盘上的文件并对其进行更改。文件路径以字符串形式提供。

## +local

创建本地 FileManager。

```js
static local(): FileManager
```

创建一个用于操作本地存储文件的管理器。

### Return value

_FileManager_
本地 FileManager。

---

## +iCloud

创建 iCloud FileManager。

```js
static iCloud(): FileManager
```

创建一个用于操作存储在 iCloud 中的文件的管理器。使用此功能需要在设备上启用 iCloud。

### Return value

_FileManager_
iCloud FileManager。

---

## -read

以数据形式读取文件内容。

```js
read(filePath: string): Data
```

以原始数据形式读取由文件路径指定的文件内容。要以字符串形式读取文件，请参阅 `readString(filePath)`；要以图像形式读取文件，请参阅 `readImage(filePath)`。

如果文件不存在，或者文件存在于 iCloud 中但尚未下载，该函数将报错。使用 `fileExists(filePath)` 检查文件是否存在，使用 `downloadFileFromiCloud(filePath)` 下载文件。请注意，即使文件存储在设备本地，调用 `downloadFileFromiCloud(filePath)` 也始终是安全的。

### Parameters

**filePath**
_string_
要读取文件的路径。

### Return value

_Data_
文件内容作为数据返回；如果无法读取文件，则返回 null。

---

## -readString

以字符串形式读取文件内容。

```js
readString(filePath: string): string
```

如果文件不存在，或者文件存在于 iCloud 中但尚未下载，该函数将报错。使用 `fileExists(filePath)` 检查文件是否存在，使用 `downloadFileFromiCloud(filePath)` 下载文件。请注意，即使文件存储在设备本地，调用 `downloadFileFromiCloud(filePath)` 也始终是安全的。

### Parameters

**filePath**
_string_
要读取文件的路径。

### Return value

_string_
文件内容作为字符串返回；如果无法读取文件，则返回 null。

---

## -readImage

以图像形式读取文件内容。

```js
readImage(filePath: string): Image
```

读取由文件路径指定的文件内容并将其转换为图像。

如果文件不存在，或者文件存在于 iCloud 中但尚未下载，该函数将报错。使用 `fileExists(filePath)` 检查文件是否存在，使用 `downloadFileFromiCloud(filePath)` 下载文件。请注意，即使文件存储在设备本地，调用 `downloadFileFromiCloud(filePath)` 也始终是安全的。

### Parameters

**filePath**
_string_
要读取文件的路径。

### Return value

_Image_
文件内容作为图像返回；如果无法读取文件，则返回 null。

---

## -write

将数据写入文件。

```js
write(filePath: string, content: Data)
```

### Parameters

**filePath**
_string_
要写入文件的路径。

**content**
_Data_
要写入磁盘的数据。

---

## -writeString

将字符串写入文件。

```js
writeString(filePath: string, content: string)
```

将内容写入磁盘上指定的文件路径。如果文件尚不存在，则将创建该文件。如果文件已存在，文件内容将被新内容覆盖。

### Parameters

**filePath**
_string_
要写入文件的路径。

**content**
_string_
要写入磁盘的内容。

---

## -writeImage

将图像写入文件。

```js
writeImage(filePath: string, image: Image)
```

将图像写入磁盘上指定的文件路径。如果文件尚不存在，则将创建该文件。如果文件已存在，文件内容将被新内容覆盖。

### Parameters

**filePath**
_string_
要写入文件的路径。

**image**
_Image_
要写入磁盘的图像。

---

## -remove

移除文件。

```js
remove(filePath: string)
```

移除指定路径的文件。请谨慎使用。已移除的文件无法恢复。

### Parameters

**filePath**
_string_
要移除文件的路径。

---

## -move

移动文件。

```js
move(sourceFilePath: string, destinationFilePath: string)
```

将文件从源路径移动到目标路径。
注意：此操作将替换目标位置已存在的任何文件。

### Parameters

**sourceFilePath**
_string_
要移动文件的路径。

**destinationFilePath**
_string_
文件移动到的目标路径。

---

## -copy

复制文件。

```js
copy(sourceFilePath: string, destinationFilePath: string)
```

将文件从源路径复制到目标路径。
如果目标文件路径已存在文件，操作将失败，文件不会被复制。

### Parameters

**sourceFilePath**
_string_
要复制文件的路径。

**destinationFilePath**
_string_
文件复制到的目标路径。

---

## -fileExists

检查文件是否存在。

```js
fileExists(filePath: string): bool
```

检查指定文件路径是否存在文件。在移动或复制到目标位置之前检查这一点是个好习惯，因为这些操作会替换目标文件路径中已存在的任何文件。

### Parameters

**filePath**
_string_
要检查的文件路径。

### Return value

_bool_
如果文件存在则为 true，否则为 false。

---

## -isDirectory

检查路径是否指向目录。

```js
isDirectory(path: string): bool
```

### Parameters

**path**
_string_
要检查的路径。

### Return value

_bool_
如果路径指向目录则为 true，否则为 false。

---

## -createDirectory

在指定路径创建目录。

```js
createDirectory(path: string, intermediateDirectories: bool)
```

你可以选择创建所有中间目录。

### Parameters

**path**
_string_
要创建目录的路径。

**intermediateDirectories**
_bool_
是否创建所有中间目录。默认为 false。

---

## -temporaryDirectory

临时目录的路径。

```js
temporaryDirectory(): string
```

用于获取磁盘上临时目录的路径。
持久化在临时目录中的数据通常比持久化在缓存目录中的数据存活时间更短。

操作系统可能随时删除存储在此目录中的文件，因此你不应依赖它进行长期存储。
如果需要长期存储，请参阅 documentsDirectory() 或 libraryDirectory()。此目录不在应用、操作扩展和 Siri 之间共享。

### Return value

_string_
临时目录的路径。

---

## -cacheDirectory

缓存目录的路径。

```js
cacheDirectory(): string
```

用于获取磁盘上缓存目录的路径。
操作系统可能随时删除存储在此目录中的文件，因此你不应依赖它进行长期存储。

持久化在缓存目录中的数据通常比持久化在临时目录中的数据存活时间更长。

如果需要长期存储，请参阅 documentsDirectory() 或 libraryDirectory()。此目录不在应用、操作扩展和 Siri 之间共享。

### Return value

_string_
缓存目录的路径。

---

## -documentsDirectory

文档目录的路径。

```js
documentsDirectory(): string
```

用于获取文档目录的路径。你的脚本存储在此目录中。如果启用了 iCloud，你的脚本将存储在 iCloud 中的文档目录中，否则将存储在本地文档目录中。该目录可用于长期存储。存储在此目录中的文档可以通过"文件"应用访问。存储在本地文档目录中的文件不会显示在"文件"应用中。

### Return value

_string_
文档目录的路径。

---

## -libraryDirectory

库目录的路径。

```js
libraryDirectory(): string
```

用于获取库目录的路径。该目录可用于长期存储。存储在此目录中的文档无法通过"文件"应用访问。

### Return value

_string_
库目录的路径。

---

## -joinPath

连接两个路径组件。

```js
joinPath(lhsPath: string, rhsPath: string): string
```

连接两个路径以创建一个路径。例如，将目录路径与文件名连接。这是为传递给 FileManager 的读取和写入函数创建新文件路径的推荐方法。

### Parameters

**lhsPath**
_string_
新路径的左侧部分。

**rhsPath**
_string_
新路径的右侧部分。

### Return value

_string_
连接两个路径组件后的路径。

---

## -allTags

读取文件的所有标签。

```js
allTags(filePath: string): [string]
```

从指定路径的文件中读取标签。标签可以通过"文件"应用或 FileManager 提供的 API 进行读取、添加和移除。

如果文件不存在，或者文件存在于 iCloud 中但尚未下载，该函数将报错。使用 `fileExists(filePath)` 检查文件是否存在，使用 `downloadFileFromiCloud(filePath)` 下载文件。请注意，即使文件存储在设备本地，调用 `downloadFileFromiCloud(filePath)` 也始终是安全的。

### Parameters

**filePath**
_string_
要从中读取标签的文件路径。

### Return value

_[string]_
读取到的标签。

---

## -addTag

向文件添加标签。

```js
addTag(filePath: string, tag: string)
```

一个标签只能添加到一个文件一次。无法为标签指定颜色。你可以使用"文件"应用创建标签以指定颜色，然后使用 FileManager API 将它们添加到文件中。

如果文件不存在，或者文件存在于 iCloud 中但尚未下载，该函数将报错。使用 `fileExists(filePath)` 检查文件是否存在，使用 `downloadFileFromiCloud(filePath)` 下载文件。请注意，即使文件存储在设备本地，调用 `downloadFileFromiCloud(filePath)` 也始终是安全的。

### Parameters

**filePath**
_string_
要添加标签的文件路径。

**tag**
_string_
要添加的标签。可以是现有标签或新标签。

---

## -removeTag

从文件中移除标签。

```js
removeTag(filePath: string, tag: string)
```

如果文件不存在，或者文件存在于 iCloud 中但尚未下载，该函数将报错。使用 `fileExists(filePath)` 检查文件是否存在，使用 `downloadFileFromiCloud(filePath)` 下载文件。请注意，即使文件存储在设备本地，调用 `downloadFileFromiCloud(filePath)` 也始终是安全的。

### Parameters

**filePath**
_string_
要从中移除标签的文件路径。

**tag**
_string_
要移除的标签。

---

## -readExtendedAttribute

从文件中读取扩展属性。

```js
readExtendedAttribute(filePath: string, name: string): string
```

扩展属性是可以存储在文件上的元数据。请注意，扩展属性不会与 iCloud 同步。

如果属性不存在，该函数将返回 `null`。

如果文件不存在，或者文件存在于 iCloud 中但尚未下载，该函数将报错。使用 `fileExists(filePath)` 检查文件是否存在，使用 `downloadFileFromiCloud(filePath)` 下载文件。请注意，即使文件存储在设备本地，调用 `downloadFileFromiCloud(filePath)` 也始终是安全的。

### Parameters

**filePath**
_string_
要从中读取扩展属性的文件路径。

**name**
_string_
要读取的扩展属性的名称。

### Return value

_string_
扩展属性的值。

---

## -writeExtendedAttribute

向文件写入扩展属性。

```js
writeExtendedAttribute(filePath: string, value: string, name: string)
```

扩展属性是可以存储在文件上的元数据。请注意，扩展属性不会与 iCloud 同步。

如果文件不存在，或者文件存在于 iCloud 中但尚未下载，该函数将报错。使用 `fileExists(filePath)` 检查文件是否存在，使用 `downloadFileFromiCloud(filePath)` 下载文件。请注意，即使文件存储在设备本地，调用 `downloadFileFromiCloud(filePath)` 也始终是安全的。

### Parameters

**filePath**
_string_
要添加扩展属性的文件路径。

**value**
_string_
扩展属性的值。

**name**
_string_
扩展属性的名称。用于在以后检索该值。

---

## -removeExtendedAttribute

从文件中移除扩展属性。

```js
removeExtendedAttribute(filePath: string, name: string)
```

扩展属性是可以存储在文件上的元数据。请注意，扩展属性不会与 iCloud 同步。

如果文件不存在，或者文件存在于 iCloud 中但尚未下载，该函数将报错。使用 `fileExists(filePath)` 检查文件是否存在，使用 `downloadFileFromiCloud(filePath)` 下载文件。请注意，即使文件存储在设备本地，调用 `downloadFileFromiCloud(filePath)` 也始终是安全的。

### Parameters

**filePath**
_string_
要从中移除扩展属性的文件路径。

**name**
_string_
要移除的扩展属性的名称。

---

## -allExtendedAttributes

读取文件上的所有扩展属性。

```js
allExtendedAttributes(filePath: string): [string]
```

扩展属性是可以存储在文件上的元数据。请注意，扩展属性不会与 iCloud 同步。

### Parameters

**filePath**
_string_
要从中读取扩展属性的文件路径。

### Return value

_[string]_
所有扩展属性的数组。

---

## -getUTI

获取指定文件的 UTI。

```js
getUTI(filePath: string): string
```

Uniform Type Identifier（统一类型标识符）是一个标识文件类型的字符串。

### Parameters

**filePath**
_string_
要获取 UTI 的文件路径。

### Return value

_string_
文件的 UTI。

---

## -listContents

列出目录的内容。

```js
listContents(directoryPath: string): [string]
```

列出指定目录中的所有内容。返回的数组包含指定目录中所有文件和目录的文件名。

### Parameters

**directoryPath**
_string_
目录的路径。

### Return value

_[string]_
指定目录中所有文件和目录的名称。

---

## -fileName

获取文件的名称。

```js
fileName(filePath: string, includeFileExtension: bool): string
```

接受文件路径并返回文件名称。也支持获取目录的名称。
返回的文件名可选择是否包含文件扩展名。

### Parameters

**filePath**
_string_
要获取名称的文件路径。

**includeFileExtension**
_bool_
是否包含文件扩展名。默认为 false。

### Return value

_string_
文件的名称。

---

## -fileExtension

获取文件的扩展名。

```js
fileExtension(filePath: string): string
```

接受文件路径并返回文件的扩展名，例如 ".jpg" 或 ".js"。对于目录返回空字符串。

### Parameters

**filePath**
_string_
要获取扩展名的文件路径。

### Return value

_string_
文件的扩展名。

---

## -bookmarkedPath

获取已添加书签的文件或文件夹的路径。

```js
bookmarkedPath(name: string): string
```

获取已添加书签的文件或文件夹的路径。使用文件书签可以访问 Scriptable 文档目录之外的文件和文件夹。

你可以从 Scriptable 的设置中编辑文件书签。

如果书签不存在，该函数将抛出错误。

请注意，从 Scriptable 设置中创建的书签只能在应用中运行脚本时使用，而不能从共享表单、Siri 和 Shortcuts 中使用。如果你希望从 Siri 或 Shortcuts 应用中使用书签，则必须使用 Shortcuts 应用中 Scriptable 的"创建文件书签"快捷指令操作来创建书签。

### Parameters

**name**
_string_
要为其创建路径的书签名称。

### Return value

_string_
已添加书签的文件或文件夹的路径。

---

## -bookmarkExists

检查书签是否存在。

```js
bookmarkExists(name: string): bool
```

检查是否存在具有指定名称的文件书签。

你可以从 Scriptable 的设置中编辑文件书签。

请注意，从 Scriptable 设置中创建的书签只能在应用中运行脚本时使用，而不能从共享表单、Siri 和 Shortcuts 中使用。如果你希望从 Siri 或 Shortcuts 应用中使用书签，则必须使用 Shortcuts 应用中 Scriptable 的"创建文件书签"快捷指令操作来创建书签。

### Parameters

**name**
_string_
书签的名称。

### Return value

_bool_
如果指定名称的书签存在则为 true，否则为 false。

---

## -downloadFileFromiCloud

如有必要，从 iCloud 下载文件。

```js
downloadFileFromiCloud(filePath: string): Promise
```

如果文件尚未下载，从 iCloud 下载文件。如果你传入的文件路径指向不存储在 iCloud 中的文件，返回的 Promise 将立即完成，因此传入任何文件路径都是安全的。

### Parameters

**filePath**
_string_
要从 iCloud 下载的文件路径。

### Return value

_Promise_
文件下载完成后变为已完成状态的 Promise。

---

## -isFileStoredIniCloud

检查文件是否存储在 iCloud 中。

```js
isFileStoredIniCloud(filePath: string): bool
```

检查文件是存储在 iCloud 中还是设备本地。如果文件不存在，该函数返回 false。使用 `fileExists(filePath)` 检查文件是否存在。

### Parameters

**filePath**
_string_
文件的路径。

### Return value

_bool_
如果文件存储在 iCloud 中则为 true，否则为 false。

---

## -isFileDownloaded

检查文件是否已下载。

```js
isFileDownloaded(filePath: string): bool
```

如果文件存储在 iCloud 中且尚未下载，此函数返回 false。在这种情况下，可以使用 `downloadFileFromiCloud(filePath)` 下载文件。如果文件不存储在 iCloud 中而是存储在设备本地，此函数返回 true。

如果文件不存在，该函数返回 false。使用 `fileExists(filePath)` 检查文件是否存在。

### Parameters

**filePath**
_string_
文件的路径。

### Return value

_bool_
如果文件已下载则为 true，否则为 false。

---

## -creationDate

读取文件的创建日期。

```js
creationDate(filePath: string): Date
```

如果无法读取创建日期，返回的值将为 null。

### Parameters

**filePath**
_string_
文件的路径。

### Return value

_Date_
文件的创建日期。

---

## -modificationDate

读取文件的修改日期。

```js
modificationDate(filePath: string): Date
```

如果无法读取修改日期，返回的值将为 null。

### Parameters

**filePath**
_string_
文件的路径。

### Return value

_Date_
文件最后修改的日期。

---

## -fileSize

文件大小（以千字节为单位）。

```js
fileSize(filePath: string): number
```

如果无法读取文件大小，返回的值将为 null。

### Parameters

**filePath**
_string_
文件的路径。

### Return value

_number_
以千字节为单位的文件大小。

---

## -allFileBookmarks

读取在设置中创建的所有文件书签。

```js
allFileBookmarks(): [{string: string}]
```

文件书签用于为文件或文件夹添加书签，以便之后读取或写入。文件书签从 Scriptable 的设置中创建。

此函数返回所有文件书签，形式为对象数组，每个对象如下所示。

```js
{
"name": "My Bookmark",
"source": "host"
}
```

source 可以是 `host`（表示可在应用中使用的文件书签）或 `siri_shortcuts`（表示可在 Siri 和 Shortcuts 中使用的文件书签）。

---
