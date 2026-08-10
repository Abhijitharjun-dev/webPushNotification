import { useEffect, useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  useEffect(()=>{
    if("serviceWorker" in navigator){
      navigator.serviceWorker.register("/service-worker.js").then((registeration)=>{
        console.log("service worker registered",registeration);
        
      }).catch((error)=>{
        console.error("servie worker registeration failed",error);
        
      
      });
    }
  },[]);

  const VAPID_PUBLIC_KEY =
    "BA8thkGquXopcGPB5d4dPrbWz21rdpLb6fqpDZoGv0xOaPpdGQl5syZ4_f_W3PKEtN1M7HSgpXve4creEt108N8";

  const reqiestNotificagtionPermission = async()=>{
    const permission = await Notification.requestPermission();
    console.log("Notification permission",permission);
    
  }

  function urlBase64ToUint8Array(base64String) {

    const padding = "=".repeat(
        (4 - base64String.length % 4) % 4
    );

    const base64 = (
        base64String +
        padding
    )
        .replace(/-/g, "+")
        .replace(/_/g, "/");

    const rawData = window.atob(base64);

    return Uint8Array.from(
        [...rawData],
        char => char.charCodeAt(0)
    );
}

  const subscribeToPush = async()=>{
    try{
      const registeration = await navigator.serviceWorker.ready
     
            const subscription  = await registeration.pushManager.subscribe({
        userVisibleOnly:true,
        applicationServerKey:urlBase64ToUint8Array(VAPID_PUBLIC_KEY)
      });
      console.log("Push Subscription:", subscription);
      const response = await fetch("http://localhost:8081/api/push/subscribe",{
        method:"POST",
        headers:{
           "Content-Type": "application/json"
        },
        body:JSON.stringify(subscription.toJSON())
      });
      console.log("Backend response",await response.text());
      

    }catch (error) {
        console.error("Push subscription failed:", error);
    }
  }

  return (
    <>
      <div>
            <h1>Web Push Notification</h1>
            <p>Waiting for notification setup...</p>

            <button onClick={reqiestNotificagtionPermission}>Enable notification</button>
            <button onClick={subscribeToPush}>
    Subscribe to Push
</button>
        </div>
    </>
  )
}

export default App
