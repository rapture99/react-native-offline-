import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
// Log file path (you can change the filename or location

// Function to log messages to a file
export const logToFile = async (message: string) => {

    try {
        // Define a reliable file path (use documentDirectory for writable storage)
        // Define the folder path
        const logFolderPath = `${FileSystem.documentDirectory}logsFolder/`;

        // Create the directory if it doesn't exist
        const dirInfo = await FileSystem.getInfoAsync(logFolderPath);
        if (!dirInfo.exists) {
            await FileSystem.makeDirectoryAsync(logFolderPath, { intermediates: true });
        }

        // Define the log file path
        const logFilePath = `${logFolderPath}logs.txt`;

        const timestamp = new Date().toISOString();
        const logMessage = `${timestamp} - ${message}\n`;

        // Check if the file exists
        const fileInfo = await FileSystem.getInfoAsync(logFilePath);
        let existingLogs = '';

        // If the file exists, read its contents
        if (fileInfo.exists) {
            existingLogs = await FileSystem.readAsStringAsync(logFilePath, { encoding: FileSystem.EncodingType.UTF8 });
        }

        // Append the new log message to the existing logs
        const updatedLogs = existingLogs + logMessage;

        // Write the updated logs back to the file
        await FileSystem.writeAsStringAsync(logFilePath, updatedLogs, { encoding: FileSystem.EncodingType.UTF8 });

        console.log('Log saved successfully');
    } catch (error) {
        console.error('Error writing log:', error);
    }
}
export const readLogs = async () => {
    try {
        const logFilePath = `${FileSystem.documentDirectory}logsFolder/logs.txt`;

        // Check if file exists
        const fileInfo = await FileSystem.getInfoAsync(logFilePath);

        if (!fileInfo.exists) {
            console.log("Log file doesn't exist");
            return;
        }

        // Use expo-sharing to share the file
        if (await Sharing.isAvailableAsync()) {
            await Sharing.shareAsync(logFilePath);
        } else {
            console.log('Sharing is not available on this device');
        }

    } catch (error) {
        console.error('Error reading log file:', error);
    }
};
