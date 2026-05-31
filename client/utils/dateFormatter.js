// time return karega → "10:45 AM"
export const formatTime = (createdAt) => {
    return new Date(createdAt).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
    });
};

// date return karega → "24/12/2025"
export const formatDate = (createdAt) => {
    return new Date(createdAt).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    });
};
