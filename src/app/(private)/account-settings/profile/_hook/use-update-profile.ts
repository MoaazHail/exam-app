import { useMutation } from '@tanstack/react-query';
import { updateProfile, UpdateProfileData } from '../_api/update-profile';

export function useUpdateProfile() {
  return useMutation({
    mutationFn: async (data: UpdateProfileData) => {
      const payload = await updateProfile(data);

      // API error
      if ('code' in payload) {
        throw new Error(payload.message);
      }
      return payload;
    },
  });
}
