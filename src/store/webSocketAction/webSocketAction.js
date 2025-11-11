"use client";
import TYPES from "../constant";
export let socket;
export const initSocket = (token) => (dispatch) => {
  if (socket) {
    if (socket.readyState === WebSocket.OPEN) return;
    socket.close();
  }

  socket = new WebSocket(`wss://tbikiet.agilegrowthtech.in/ws?token=${token}`);

  socket.onopen = (data) => {
    dispatch({
      type: TYPES.SET_SOCKET_CONNECTION_SUCCESS,
      payload: data?.onlineUsers
    });
  };

  socket.onclose = () => {
    dispatch({
      type: TYPES.SET_SOCKET_CONNECTION_FAILURE
    });
    // toast.error("Disconnected from chat server. Reconnecting...");
    socket = null;
    
    // Attempt to reconnect after 5 seconds
    setTimeout(() => {
      if (!socket) {
        dispatch(initSocket(token));
      }
    }, 5000);
  };

  socket.onerror = (e) => {
    console.error("WebSocket error:", e);
    // toast.error("Connection error. Please check your internet connection.");
  };

  socket.onmessage = (event) => {
    const data = JSON.parse(event.data);
    switch (data.type) {
      case "savedMessage":
       
        dispatch({
          type: TYPES.SEND_MESSAGE_SUCCESS,
          payload: data.message,
        });
        break;

      case "newMessage":
         
         dispatch({
            type:TYPES.NEW_MESSAGE_RECEIVED,
            payload: data.message,
         })
        break;

      case "markAsSeen":
         dispatch({
          type:TYPES.MESSAGE_MARKED_AS_SEEN,
          payload:{
             id :data.messageId,
             userId:data.receiverId,


          },
         })
        break;
      case "onlineUsers":
    dispatch({
      type:TYPES.SET_SOCKET_CONNECTION_SUCCESS,
      payload:data?.onlineUsers
    })

      case "userConnected":
        dispatch({
          type:TYPES.SET_ACTIVE_USER,
          payload:data?.id
        })
        break;
      case "userDisconnected":
      
        dispatch({
          type:TYPES.RESET_ACTIVE_USER,
          payload:data?.id
        })

      default:
    }
  };
};

export const socketSendMessage = (receiverId, message) => {
   
  socket?.send(
    JSON.stringify({
      type: "sendMessage",
      receiverId,
      message,
    })
  );
};
export const socketMarkAsSeen = (id) =>{
   
      socket?.send(
        JSON.stringify(
          {
            type: "markAsSeen",
            messageId:id,
          }
        )
      )
}


