'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import Spinner from '@/components/component/spinner';
import { FetchSchemes } from '@/store/Action/ProgramAction';
import { getAdminDetails } from '@/store/Action/getAdminDetailAction';

export default function Check() {
  const dispatch = useDispatch();
  const { loading: fetchSchemesLoading } = useSelector(
    state => state.ProgramReducer,
  );
  const { loading: fetchProgramLoading } = useSelector(
    state => state.fetchProgram,
  );

  const { loading, success } = useSelector(state => state.getAdminDetails);
const [apiCall,setApiCall]=useState(0);
  const path = usePathname();
  const router = useRouter();
  useEffect(() => {
    dispatch(getAdminDetails());
    dispatch(FetchSchemes());
    setApiCall(apiCall=>apiCall++)
  }, []);

  useEffect(() => {    
    if (!loading) {
      if (path != '/signin' && !success && apiCall!==0) {
        router.push('/signin');
      }
      if (path === '/signin' && success) {
        router.push('/admin/dashboard');
      }
    }
  }, [apiCall,path]);

  return (
    <>
      {(loading || fetchSchemesLoading || fetchProgramLoading) && <Spinner />}
    </>
  );
}
