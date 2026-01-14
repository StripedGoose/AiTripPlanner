'use client'
import React, { useContext, useEffect, useState } from 'react'
import Header from './_components/Header';
import { useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { useUser } from '@clerk/nextjs';
import { UserDetailContext } from './contex/UserDetailContex';
import { User } from '@clerk/nextjs/server';

function Provider({ children }: Readonly<{ children: React.ReactNode }>) {
  const createUser = useMutation(api.user.createNewUser);
  const [UserDetail, setUserDetail] = useState<any>();
  const { user } = useUser();

  useEffect(() => {
    const createNewUserInDB = async () => {
      if (user) {
        try {
          const result = await createUser({
            email: user.primaryEmailAddress?.emailAddress || '',
            imageUrl: user.imageUrl || undefined,
            name: user.fullName || user.firstName || 'Anonymous'
          });
          setUserDetail(result);
          console.log('User created/retrieved:', result);
        } catch (error) {
          console.error('Error in createNewUser:', error);
        }
      }
    };
    
    createNewUserInDB();
  }, [user, createUser]);

  return (
    <UserDetailContext.Provider value = {{UserDetail, setUserDetail}}>
      <div>
        <Header />
        {children}
      </div>
    </UserDetailContext.Provider>
  )
}

export default Provider;
 
export const useUserDetail = () => {
  return useContext(UserDetailContext);
}