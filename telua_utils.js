/**
 * Mã hóa một chuỗi Unicode (bao gồm tiếng Việt có dấu) sang Base64 an toàn.
 * * Quá trình: Chuỗi Unicode -> UTF-8 Bytes -> Base64
 * * @param {string} str - Chuỗi đầu vào (ví dụ: "Chuỗi tiếng Việt").
 * @returns {string} - Chuỗi Base64 đã được mã hóa.
 */
const encodeBase64 = (str) => {
    try {
        // 1. Dùng TextEncoder để chuyển chuỗi Unicode sang mảng byte UTF-8 (Uint8Array)
        const utf8Bytes = new TextEncoder().encode(str);

        // 2. Chuyển mảng byte UTF-8 thành chuỗi "binary" (tương thích với btoa)
        // String.fromCodePoint có thể xử lý các giá trị byte này.
        const binaryString = String.fromCodePoint(...utf8Bytes);

        // 3. Sử dụng btoa() để mã hóa chuỗi binary thành Base64
        return btoa(binaryString);
    } catch (e) {
        console.error("Lỗi mã hóa Base64 Unicode:", e);
        // Trả về chuỗi rỗng hoặc giá trị lỗi tùy theo nhu cầu ứng dụng
        return "";
    }
};

// --- Bạn có thể thêm hàm giải mã ngược lại nếu cần ---
/**
 * Giải mã một chuỗi Base64 thành chuỗi Unicode (bao gồm tiếng Việt có dấu).
 * * Quá trình: Base64 -> UTF-8 Bytes -> Chuỗi Unicode
 * * @param {string} encoded - Chuỗi Base64 đã được mã hóa.
 * @returns {string} - Chuỗi Unicode đã được giải mã.
 */
const decodeBase64 = (encoded) => {
    try {
        // 1. Dùng atob() để giải mã Base64 thành chuỗi "binary"
        const binaryString = atob(encoded);

        // 2. Chuyển chuỗi binary thành mảng byte (Uint8Array)
        const bytes = Uint8Array.from(binaryString, (c) => c.codePointAt(0));

        // 3. Dùng TextDecoder để chuyển mảng byte UTF-8 về chuỗi Unicode
        return new TextDecoder().decode(bytes);

    } catch (e) {
        console.error("Lỗi giải mã Base64 Unicode:", e);
        return "";
    }
};
