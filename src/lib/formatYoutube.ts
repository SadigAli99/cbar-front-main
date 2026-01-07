export const formatYoutubeEmbed = (url: string = '') => {
  if (!url) return '';

  // https://youtu.be/VIDEO_ID
  if (url.includes('youtu.be/')) {
    return `https://www.youtube.com/embed/${url.split('youtu.be/')[1].split('?')[0]}`;
  }

  // https://www.youtube.com/watch?v=VIDEO_ID
  if (url.includes('watch?v=')) {
    return `https://www.youtube.com/embed/${url.split('watch?v=')[1].split('&')[0]}`;
  }

  // Zaten embed formatındadırsa
  if (url.includes('/embed/')) {
    return url;
  }

  return url;
};
