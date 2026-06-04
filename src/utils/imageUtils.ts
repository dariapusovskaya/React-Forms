export const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => {
            resolve(reader.result as string);
        };

        reader.onerror = () => {
            reject(Error);
        };

        reader.readAsDataURL(file);
    });
};

export const validateImage = (file: File): string | null => {
    const allowedTypes = ['image/jpeg', 'image/png'];

    const maxSize = 5 * 1024 * 1024;

    if (!allowedTypes.includes(file.type)) {
        return 'Only JPEG and PNG images are allowed';
    }

    if (file.size > maxSize) {
        return 'Image must be less than 5MB';
    }

    return null;
}