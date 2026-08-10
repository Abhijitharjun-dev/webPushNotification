console.log("Service Worker loaded");


self.addEventListener("push",(event)=>{
   console.log("Push event received");

   let data = {};
   if(event.data){
    data = event.data.json();
   }
   
   const title = data.title || "Web Push Notification"

   const options = {
    body:data.message || "You received a notification!",
    icon:"./vita.svg"
   };
   event.waitUntil(
     self.registration.showNotification(
            title,
            options
        )
   )
})