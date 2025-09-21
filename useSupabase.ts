import { useState } from 'react';
import { supabase } from './supabaseClient';

export const useSupabase = () => {
  const [isLoading, setIsLoading] = useState(false);

  const uploadFile = async (file: File) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.storage
        .from('avatars')
        .upload(`${Date.now()}_${file.name}`, file);
      if (error) {
        throw error;
      }
      return data;
    } catch (error) {
      console.error('Error uploading file:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return { uploadFile, isLoading };
};
