export const formatImgUrl = (url: string | null) => {
    return url ? `${process.env.REACT_APP_BASE_URL?.replace('/api/', '')}${url}` : 'https://archive.org/download/placeholder-image/placeholder-image.jpg';
};

export const getFormattedDate  = (date: Date) => {
    return new Date(date).toLocaleDateString()
}