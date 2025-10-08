'use server';

import { revalidatePath } from 'next/cache';

export async function uploadArrayFromFile(formData: FormData) {
  const file = formData.get('arrayFile') as File;
  if (!file || file.size === 0) {
    return { error: 'No file uploaded.', data: null };
  }

  try {
    const text = await file.text();
    const numbers = text
      .trim()
      .split(/[\s,]+/)
      .filter(Boolean)
      .map(val => {
        const num = Number(val);
        if (isNaN(num)) throw new Error(`Invalid number in file: ${val}`);
        return num;
      });

    if (numbers.some(isNaN)) {
      return { error: 'File contains non-numeric values.', data: null };
    }
    
    if (numbers.length > 100) {
        return { error: 'Array size cannot exceed 100 elements.', data: null };
    }

    // Here you would save to a database.
    // For this example, we'll just log it to the server console.
    console.log('Array uploaded from file:', numbers);

    revalidatePath('/'); // Not strictly necessary here but good practice
    return { data: numbers, error: null };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to process file.';
    console.error('Error processing file:', error);
    return { error: message, data: null };
  }
}
