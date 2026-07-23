---
title: "FileManager"
source: https://docs.scriptable.app/filemanager/
upstreamLastModified: 2024-11-27
upstreamHash: d2941942b9a7312bcd58e2c63469b6c73bb977c63b4271106ef91a92f8a4ce69
translationStatus: source
---
Read and write files on disk.

A FileManager lets you read files stored on the disk and make changes to them. Paths to files are supplied as strings.

## +local

Creates a local FileManager.

```js
static local(): FileManager
```

Creates a file manager for operating with files stored locally.

### Return value

_FileManager_
Local FileManager.

---

## +iCloud

Creates an iCloud FileManager.

```js
static iCloud(): FileManager
```

Creates a file manager for operating with files stored in iCloud. iCloud must be enabled on the device in order to use this.

### Return value

_FileManager_
iCloud FileManager.

---

## -read

Read contents of a file as data.

```js
read(filePath: string): Data
```

Reads the contents of the file specified by the file path as raw data. To read the file as a string see `readString(filePath)` and to read it as an image see `readImage(filePath)`.

The function will error if the file does not exist or if it exists in iCloud but has not been download. Use `fileExists(filePath)` to check if a file exists and `downloadFileFromiCloud(filePath)` to download the file. Note that it is always safe to call `downloadFileFromiCloud(filePath)`, even if the file is stored locally on the device.

### Parameters

**filePath**
_string_
Path of the file to read.

### Return value

_Data_
Contents of the file as a data or null if the file could not be read.

---

## -readString

Read contents of a file as string.

```js
readString(filePath: string): string
```

The function will error if the file does not exist or if it exists in iCloud but has not been download. Use `fileExists(filePath)` to check if a file exists and `downloadFileFromiCloud(filePath)` to download the file. Note that it is always safe to call `downloadFileFromiCloud(filePath)`, even if the file is stored locally on the device.

### Parameters

**filePath**
_string_
Path of the file to read.

### Return value

_string_
Contents of the file as a string or null if the file could not be read.

---

## -readImage

Read contents of a file as an image.

```js
readImage(filePath: string): Image
```

Reads the contents of the file specified by the file path and converts it to an image.

The function will error if the file does not exist or if it exists in iCloud but has not been download. Use `fileExists(filePath)` to check if a file exists and `downloadFileFromiCloud(filePath)` to download the file. Note that it is always safe to call `downloadFileFromiCloud(filePath)`, even if the file is stored locally on the device.

### Parameters

**filePath**
_string_
Path of the file to read.

### Return value

_Image_
Contents of the file as an image or null if the file could not be read.

---

## -write

Write data to a file.

```js
write(filePath: string, content: Data)
```

### Parameters

**filePath**
_string_
Path of file to write to.

**content**
_Data_
Data to write to disk.

---

## -writeString

Write a string to a file.

```js
writeString(filePath: string, content: string)
```

Writes the content to the specified file path on disk. If the file does not already exist, it will be created. If the file already exists the contents of the file will be overwritten with the new content.

### Parameters

**filePath**
_string_
Path of file to write to.

**content**
_string_
Content to write to disk.

---

## -writeImage

Write an image to a file.

```js
writeImage(filePath: string, image: Image)
```

Writes the image to the specified file path on disk. If the file does not already exist, it will be created. If the file already exists the contents of the file will be overwritten with the new content.

### Parameters

**filePath**
_string_
Path of file to write to.

**image**
_Image_
Image to write to disk.

---

## -remove

Removes a file.

```js
remove(filePath: string)
```

Removes the file at the specified path. Use with caution. Removed files cannot be restored.

### Parameters

**filePath**
_string_
Path of file to remove.

---

## -move

Moves a file.

```js
move(sourceFilePath: string, destinationFilePath: string)
```

Moves the file from the source path to the destination path.
Caution: This operation will replace any existing file at the the destination.

### Parameters

**sourceFilePath**
_string_
Path of the file to move.

**destinationFilePath**
_string_
Path to move the file to.

---

## -copy

Copies a file.

```js
copy(sourceFilePath: string, destinationFilePath: string)
```

Copies the file from the source path to the destination path.
If a file already exists at the destination file path, the operation will fail and the file will not be copied.

### Parameters

**sourceFilePath**
_string_
Path of the file to copy.

**destinationFilePath**
_string_
Path to copy the file to.

---

## -fileExists

Checks if the file exists.

```js
fileExists(filePath: string): bool
```

Checks if the file exists at the specified file path. Checking this before moving or copying to a destination can be a good idea as those operations will replace any existing file at the destination file path.

### Parameters

**filePath**
_string_
File path to examine.

### Return value

_bool_
True if the file exists otherwise false.

---

## -isDirectory

Checks if a path points to a directory.

```js
isDirectory(path: string): bool
```

### Parameters

**path**
_string_
Path to examine.

### Return value

_bool_
True if the path points to a directory otherwise false.

---

## -createDirectory

Creates a directory at the specified path.

```js
createDirectory(path: string, intermediateDirectories: bool)
```

You can optionally create all intermediate directories.

### Parameters

**path**
_string_
Path of directory to create.

**intermediateDirectories**
_bool_
Whether to create all intermediate directories. Defaults to false.

---

## -temporaryDirectory

Path of temporary directory.

```js
temporaryDirectory(): string
```

Used to retrieve the path of a temporary directory on disk.
Data persisted in a temporary directory will generally live shorter than data persisted in the cache directory.

The operating system may at any time delete files stored in this directory
and therefore you should not rely on it for long time storage.
If you need long time storage, see documentsDirectory() or libraryDirectory(). This directory is not shared between the app, the action extension and Siri.

### Return value

_string_
Path to temporary directory.

---

## -cacheDirectory

Path of cache directory.

```js
cacheDirectory(): string
```

Used to retrieve the path of a cache directory on disk.
The operating system may at any time delete files stored in this directory
and therefore you should not rely on it for long time storage.

Data persisted in the cache directory will generally live longer than data persisted in a temporary directory.

If you need long time storage, see documentsDirectory() or libraryDirectory(). This directory is not shared between the app, the action extension and Siri.

### Return value

_string_
Path to temporary directory.

---

## -documentsDirectory

Path of documents directory.

```js
documentsDirectory(): string
```

Used to retrieve the path to the documents directory. Your scripts are stored in this directory. If you have iCloud enabled, your scripts will be stored in the documents directory in iCloud otherwise they will be stored in the local documents directory. The directory can be used for long time storage. Documents stored in this directory can be accessed using the Files app. Files stored in the local documents directory will not appear in the Files app.

### Return value

_string_
Path to documents directory.

---

## -libraryDirectory

Path of library directory.

```js
libraryDirectory(): string
```

Used to retrieve the path to the library directory. The directory can be used for long time storage. Documents stored in this directory cannot be accessed using the Files app.

### Return value

_string_
Path to library directory.

---

## -joinPath

Joins two path components.

```js
joinPath(lhsPath: string, rhsPath: string): string
```

Joins two paths to created one path. For example to join the path to a directory with the name of a file. This is the suggested approach for creating new file paths passed to the read and write functions of a FileManager.

### Parameters

**lhsPath**
_string_
Left-hand side part of the new path.

**rhsPath**
_string_
Right-hand side part of the new path.

### Return value

_string_
Path with the two path components joined.

---

## -allTags

Reads all tags from a file.

```js
allTags(filePath: string): [string]
```

The tags are read from the file at the specified path. Tags can either be read, added and removed using the Files app by using the APIs provided by a FileManager.

The function will error if the file does not exist or if it exists in iCloud but has not been download. Use `fileExists(filePath)` to check if a file exists and `downloadFileFromiCloud(filePath)` to download the file. Note that it is always safe to call `downloadFileFromiCloud(filePath)`, even if the file is stored locally on the device.

### Parameters

**filePath**
_string_
Path of file to read tags from.

### Return value

_[string]_
Read tags.

---

## -addTag

Adds a tag to a file.

```js
addTag(filePath: string, tag: string)
```

A tag can only be added to a file once. It is not possible to specify a color for the tag. You can create the tags using the Files app to specify the color and then add them to files afterwards using the FileManager API.

The function will error if the file does not exist or if it exists in iCloud but has not been download. Use `fileExists(filePath)` to check if a file exists and `downloadFileFromiCloud(filePath)` to download the file. Note that it is always safe to call `downloadFileFromiCloud(filePath)`, even if the file is stored locally on the device.

### Parameters

**filePath**
_string_
Path of file to add the tag to.

**tag**
_string_
Tag to add. This can be an existing tag or a new tag.

---

## -removeTag

Removes a tag from a file.

```js
removeTag(filePath: string, tag: string)
```

The function will error if the file does not exist or if it exists in iCloud but has not been download. Use `fileExists(filePath)` to check if a file exists and `downloadFileFromiCloud(filePath)` to download the file. Note that it is always safe to call `downloadFileFromiCloud(filePath)`, even if the file is stored locally on the device.

### Parameters

**filePath**
_string_
Path of file to remove the tag from.

**tag**
_string_
Tag to remove.

---

## -readExtendedAttribute

Reads an extended attribute from a file.

```js
readExtendedAttribute(filePath: string, name: string): string
```

Extended attributes are metadata that can be stored on a file. Note that extended attributes are not synced with iCloud.

The function will return `null` if the attribute does not exist.

The function will error if the file does not exist or if it exists in iCloud but has not been download. Use `fileExists(filePath)` to check if a file exists and `downloadFileFromiCloud(filePath)` to download the file. Note that it is always safe to call `downloadFileFromiCloud(filePath)`, even if the file is stored locally on the device.

### Parameters

**filePath**
_string_
Path of file to read extended attribute from.

**name**
_string_
Name of the extended attribute to read.

### Return value

_string_
Value of the extended attribute.

---

## -writeExtendedAttribute

Writes an extended attribute to a file.

```js
writeExtendedAttribute(filePath: string, value: string, name: string)
```

Extended attributes are metadata that can be stored on a file. Note that extended attributes are not synced with iCloud.

The function will error if the file does not exist or if it exists in iCloud but has not been download. Use `fileExists(filePath)` to check if a file exists and `downloadFileFromiCloud(filePath)` to download the file. Note that it is always safe to call `downloadFileFromiCloud(filePath)`, even if the file is stored locally on the device.

### Parameters

**filePath**
_string_
Path of file to add an extended attribute to.

**value**
_string_
Value of the extended attribute.

**name**
_string_
Name of the extended attribute. This is used to retrieve the value at a later point.

---

## -removeExtendedAttribute

Removes an extended attribute from a file.

```js
removeExtendedAttribute(filePath: string, name: string)
```

Extended attributes are metadata that can be stored on a file. Note that extended attributes are not synced with iCloud.

The function will error if the file does not exist or if it exists in iCloud but has not been download. Use `fileExists(filePath)` to check if a file exists and `downloadFileFromiCloud(filePath)` to download the file. Note that it is always safe to call `downloadFileFromiCloud(filePath)`, even if the file is stored locally on the device.

### Parameters

**filePath**
_string_
Path of file to add an extended attribute to.

**name**
_string_
Name of the extended attribute to remove.

---

## -allExtendedAttributes

Reads all extended attributes on a file.

```js
allExtendedAttributes(filePath: string): [string]
```

Extended attributes are metadata that can be stored on a file. Note that extended attributes are not synced with iCloud.

### Parameters

**filePath**
_string_
Path of file to read extended attributes from.

### Return value

_[string]_
An array of all extended attributes.

---

## -getUTI

Gets the UTI of the specified file.

```js
getUTI(filePath: string): string
```

The Uniform Type Identifier is a string that identifies the type of file.

### Parameters

**filePath**
_string_
Path of file to get UTI of.

### Return value

_string_
The UTI of the file.

---

## -listContents

Lists content of directory.

```js
listContents(directoryPath: string): [string]
```

Lists all the contents in the specified directory. The returned array contains filenames to all files and directories in the specified directory.

### Parameters

**directoryPath**
_string_
Path to directory.

### Return value

_[string]_
Names of all the files and directories in the specified directory.

---

## -fileName

Get name of a file.

```js
fileName(filePath: string, includeFileExtension: bool): string
```

Takes a file path and returns the name of the file. Also supports getting the name of a directory.
The returned file name optionally includes the extension of the file.

### Parameters

**filePath**
_string_
path of file to get name of.

**includeFileExtension**
_bool_
Whether or not the file extension should be included. Defaults to false.

### Return value

_string_
Name of the file.

---

## -fileExtension

Get extension of a file.

```js
fileExtension(filePath: string): string
```

Takes a file path and returns the extension of the file, e.g. ".jpg" or ".js". Returns en empty string for directories.

### Parameters

**filePath**
_string_
Path of file to get extension from.

### Return value

_string_
Extension of the file.

---

## -bookmarkedPath

Get path to a bookmarked file or folder.

```js
bookmarkedPath(name: string): string
```

Gets the path to a bookmarked file or filder. Use file bookmarks to access files and folders outside Scriptables documents directory.

You can edit your file bookmarks from Scriptables settings.

The function will throw an error if the bookmark doesn't exist.

Please beware that bookmarks created from Scriptables settings only can be used when running a script in the app and not from the Share Sheet, Siri and Shortcuts. If you wish to use a bookmark from Siri or the Shortcuts app, the bookmark must be created using Scriptables "Create File Bookmark" shortcut action using the Shortcuts app.

### Parameters

**name**
_string_
Name of bookmark to create path for.

### Return value

_string_
Path to the bookmarked file or folder.

---

## -bookmarkExists

Check if a bookmark exists.

```js
bookmarkExists(name: string): bool
```

Checks if a file bookmark exists with the specified name.

You can edit your file bookmarks from Scriptables settings.

Please beware that bookmarks created from Scriptables settings only can be used when running a script in the app and not from the Share Sheet, Siri and Shortcuts. If you wish to use a bookmark from Siri or the Shortcuts app, the bookmark must be created using Scriptables "Create File Bookmark" shortcut action using the Shortcuts app.

### Parameters

**name**
_string_
Name of bookmark.

### Return value

_bool_
True of a bookmark exists for the specified name, otherwise false.

---

## -downloadFileFromiCloud

Download file from iCloud if necessary.

```js
downloadFileFromiCloud(filePath: string): Promise
```

Downloads the file from iCloud if it have not already been downloaded. If you pass in a path to a file that is not stored in iCloud, the returned promise will be resolved immediately making it safe to pass in any file path.

### Parameters

**filePath**
_string_
Path of file to download from iCloud.

### Return value

_Promise_
Promise that is fulfilled when the file have been downloaded.

---

## -isFileStoredIniCloud

Checks if a file is stored in iCloud.

```js
isFileStoredIniCloud(filePath: string): bool
```

Checks if a file is stored in iCloud or locally on the device.
The function returns false if the file does not exist. Check if a file exists using `fileExists(filePath)`

### Parameters

**filePath**
_string_
Path of file.

### Return value

_bool_
True if the file is stored in iCloud otherwise false.

---

## -isFileDownloaded

Checks if a file have been downloaded.

```js
isFileDownloaded(filePath: string): bool
```

If a file is stored in iCloud and it has not been downloaded, this function returns false. In that case, the file can be downloaded using `downloadFileFromiCloud(filePath`. If the file is not stored in iCloud but rather locally on the device, this function returns true.

The function returns false if the file does not exist. Check if a file exists using `fileExists(filePath)`

### Parameters

**filePath**
_string_
Path of file.

### Return value

_bool_
True if the file have been downloaded otherwise false.

---

## -creationDate

Reads the creation date of a file.

```js
creationDate(filePath: string): Date
```

The returned value will be null if the creation date cannot be read.

### Parameters

**filePath**
_string_
Path of file.

### Return value

_Date_
The date the file was created.

---

## -modificationDate

Reads the modification date of a file.

```js
modificationDate(filePath: string): Date
```

The returned value will be null if the modification date cannot be read.

### Parameters

**filePath**
_string_
Path of file.

### Return value

_Date_
The date the file was last modified.

---

## -fileSize

Size of the file in kilobytes.

```js
fileSize(filePath: string): number
```

The returned value will be null if the file size cannot be read.

### Parameters

**filePath**
_string_
Path of file.

### Return value

_number_
The file size measured in kilobytes.

---

## -allFileBookmarks

Reads all file bookmarks created in settings.

```js
allFileBookmarks(): [{string: string}]
```

File bookmarks are used to bookmark a file or a folder and read or write to it later. File bookmarks are created from Scriptables settings.

This function returns all file bookmarks as an array of objects that take the following form.

```js
{
"name": "My Bookmark",
"source": "host"
}
```

The source can either be `host` for file bookmarks that can be used in the app or `siri_shortcuts` for file bookmarks that can be used in Siri and Shortcuts.

---
