package com.pushnotification.webpush.service;

import java.security.Security;

import org.bouncycastle.jce.provider.BouncyCastleProvider;
import org.bouncycastle.pqc.jcajce.provider.BouncyCastlePQCProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import nl.martijndwars.webpush.Notification;
import nl.martijndwars.webpush.PushService;


@Service
public class WebPushService {
     private final String publicKey;
    private final String privateKey;

    public WebPushService(
            @Value("${vapid.public-key}") String publicKey,
            @Value("${vapid.private-key}") String privateKey,
            @Value("${vapid.subject}") String subject
    ) {
        this.publicKey = publicKey;
        this.privateKey = privateKey;
       
        if(Security.getProvider(BouncyCastleProvider.PROVIDER_NAME)==null){
            Security.addProvider(new BouncyCastleProvider());
        }

}

public void sendNotification( String endpoint,
            String p256dh,
            String auth,
            String message) throws Exception{


   PushService pushService = new PushService(publicKey,privateKey);
   Notification notification = new Notification(endpoint, p256dh, auth, message);
   pushService.send(notification);
}
}
