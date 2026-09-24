import { API_HEADER } from "@/shared/lib/constants";
import { RegisterFormValues, RegisterResponse } from "@/shared/lib/types/auth";

export default async function register(data: RegisterFormValues) {
  const response = await fetch(`${process.env.API_URL}/auth/signup`,{
          method:'POST',
          body:JSON.stringify({ ...data}),
          headers: {... API_HEADER}
        }) 
        const payload: ApiResponse<RegisterResponse> = await response.json();
        return payload;
      }