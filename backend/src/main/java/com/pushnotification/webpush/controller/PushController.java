package com.pushnotification.webpush.controller;

import org.springframework.web.bind.annotation.*;

import com.pushnotification.webpush.dto.PushSubscriptionRequest;
import com.pushnotification.webpush.dto.SendNotificationRequest;
import com.pushnotification.webpush.service.WebPushService;

@RestController
@RequestMapping("/api/push")
@CrossOrigin(origins = "http://localhost:5173")
public class PushController {
     private PushSubscriptionRequest subscription;
     private WebPushService webPushService;

      public PushController(WebPushService webPushService) {
        this.webPushService = webPushService;
    }

      @PostMapping("/subscribe")
    public String subscribe(
            @RequestBody PushSubscriptionRequest request) {

        this.subscription = request;

        System.out.println("Push subscription received!");
        System.out.println("Endpoint: " + request.getEndpoint());

        return "Subscription saved";
    }


    @PostMapping("/send")
    public String sendNotification(@RequestBody SendNotificationRequest request) throws Exception{
             if(subscription==null)return "No push subscription available";
           String payload = """
        {
            "title": "Web Push Notification",
            "message": "%s"
        }
        """.formatted(request.getMessage());
            webPushService.sendNotification(
            subscription.getEndpoint(),
            subscription.getKeys().getP256dh(),
            subscription.getKeys().getAuth(),
            payload
    );
    return "Push notification sent";
    }
}
