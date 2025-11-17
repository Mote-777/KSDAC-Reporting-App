import { getSetting } from '../utils/storage';
declare var saveAs: any;

// A helper function to verify and potentially request permission for a directory handle.
const verifyPermission = async (fileHandle: any, readWrite: boolean): Promise<boolean> => {
    const options: any = {};
    if (readWrite) {
        options.mode = 'readwrite';
    }
    // Check if permission was already granted. If so, return true.
    if ((await fileHandle.queryPermission(options)) === 'granted') {
        return true;
    }
    // Request permission. If the user grants it, return true.
    if ((await fileHandle.requestPermission(options)) === 'granted') {
        return true;
    }
    // The user didn't grant permission, so return false.
    return false;
};


export const saveFile = async (blob: Blob, fileName: string): Promise<void> => {
    try {
        const dirHandle = await getSetting<FileSystemDirectoryHandle>('directoryHandle');
        
        if (dirHandle && await verifyPermission(dirHandle, true)) {
            const fileHandle = await dirHandle.getFileHandle(fileName, { create: true });
            const writable = await fileHandle.createWritable();
            await writable.write(blob);
            await writable.close();
            // Optionally, provide a notification to the user that the file was saved.
            console.log(`File "${fileName}" saved successfully to the selected directory.`);
            return;
        }
    } catch (err: any) {
        console.error("Error saving file with File System Access API, falling back.", err);
        // Fallback to saveAs if there's any error (e.g., user cancels, permission denied, API not supported).
    }

    // Fallback for browsers that don't support the API or if the user denies permission.
    saveAs(blob, fileName);
};