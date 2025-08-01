// 'use server';

// import { cookies } from 'next/headers';

// export async function expiredCookies(key: string, value: string) {
//   (await cookies()).set(key, value, {
//     httpOnly: true,
//     maxAge: 1, 
   
//   });
// }

'use server'
 
import { cookies } from 'next/headers'
 
export async function expiredCookies(key: string, value: string) {
  (await cookies()).set(key, value, { maxAge: 0 })
}
