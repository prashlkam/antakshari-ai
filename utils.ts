
// A simple function to get the last valid letter of a song title.
// It finds the last word and returns its last character, ignoring punctuation.
export const getLastLetter = (title: string): string => {
  const cleanedTitle = title.replace(/[^\p{L}\s]/gu, '').trim(); // Remove punctuation, keep letters and spaces
  if (!cleanedTitle) return '';
  
  const words = cleanedTitle.split(/\s+/);
  const lastWord = words[words.length - 1];
  
  if (lastWord) {
    return lastWord.charAt(lastWord.length - 1).toUpperCase();
  }
  
  return '';
};