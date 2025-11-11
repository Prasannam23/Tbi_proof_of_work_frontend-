export const getHeaders = () => {
  return {
    Refresh: localStorage.getItem('refreshTokenAdmin'),
    Access: localStorage.getItem('accessTokenAdmin')
  };
};
