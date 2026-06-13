const fs = require("fs");

(async () => {
  const response = await fetch("https://shopee.co.id/api/v4/shop/rcmd_items", {
    headers: {
      accept: "application/json",
      "accept-language": "en-US,en;q=0.9,id;q=0.8,am;q=0.7,my;q=0.6",
      "af-ac-enc-dat": "91e5b6858be6062b",
      "af-ac-enc-sz-token": "",
      "content-type": "application/json",
      "d-nonptcha-sync": "AAAG9RRlGFsAAAEAAAcvDhqCgffJaEABzAEdAAAExg==",
      priority: "u=1, i",
      "sec-ch-ua":
        '"Google Chrome";v="149", "Chromium";v="149", "Not)A;Brand";v="24"',
      "sec-ch-ua-mobile": "?0",
      "sec-ch-ua-platform": '"Windows"',
      "sec-fetch-dest": "empty",
      "sec-fetch-mode": "cors",
      "sec-fetch-site": "same-origin",
      "x-api-source": "pc",
      "x-csrftoken": "cpfgRusDHrPMRCxob5bq1BTaiifwCxN1",
      "x-requested-with": "XMLHttpRequest",
      "x-sap-ri": "da1f2d6aba7dbefa6c11653c0a0180908ea1a9a3eb1c238db58e",
      "x-sap-sec":
        "ridHyDHWuNFtAlWQ+JGF/6Y/1qeBH11hNIgxZUBzauxnu10Lxv2Wa84PptzleKh/fdSi1k6qjD7cha560kh5Q5zbRGf7eqE2DvMF+AKyirvC2NIOvSNg1BE0rnG7hPAMHOs81I7ppxfSs4NwP+IWc1kdEH/VyBw0gX1xg5FG9yN1Eot3+TKXBONuN/iKVkCcWX9n9i55GupWPha7ZnOTMxNpjJFnYSv5MBOrjNIRKE4Sf+V5BEMN3LX+/d5M4FyElGswEyfUwgG32/nzKcki4DDgNni//sjlOJt/7KyBa8lx1OoRmLq3ytEFiCK+oeBO/yT/W5U0sYzFKqD2LNbCEC0duoCx/TL0c06zzX3PQDcNmkJq/OqEz29H7FW7unBsl0THspXGo1VxjOnGkMDzP920uzJEwl/5CDqxZMU6hU3DSzIGw7pSuwcsEpkQC0zOfXWv7yNJxEIWlwt9JzJsSQfLf+OEeylsA9dRQToZCKD4h0WhqsQvtJcw1jE12ol9v0S+mh46hS+ZVD8jRUAm/ACeySQ7862Qe69OIQsXqjvnYSN0BC23NaTKcFIJeE5PWrCThetveluZibU66u3pw97GOUJBMv0+8TtgsKUUKP5ZA0Ws77/Kwz7CRClO4/2PXXv9/ZOYO2KiT9VtjQyWcNCvJ2lzcC2X7jM3wJqmzvFSac6oDAPVWrDfyekY2H6WC0DDLB1BBW65qDJidcfK0ysHchCAmX6BI7xwSNCXXKJGwWFhVDRqamPQxW0nOqcX+0rbHKDAeFpzKU5oE+SsQeMPQ2zDBgxLO3wylvCEHR21+sgPegHi7Bu2XcraTFtNbWs5Ba8h4gUy8+2+F8cMuQN3KQHN8uGrloOthtNgjRuLOa49GIaLM/yAjadCia/i+ObK6CqI/k03JHL+adcH3zfUDv4eSxw7KSfx+aLOsD5gy6g2LSIdtRzFJeDpNtuBydhztp8s1jMO1OkmyN8q2mf3Jy2lDSDPPEAKBafZ/dHm2bbsupe+ql9fkD66xO7wAuMTMDrHUAsYL2J2TZxwD0loFxyIwIf83Mfs/eDYEAg+DKQxTXi7sltoeujjOft3AF1JxspwUAqas3+GIvfgtNNFpAKXlv5oOsw4cXsPoBWrYFRBKz83ygeA1bGGXHQznE/LbNI1uqhI9EtJKgaonby/m2c4B45zcimJ/OjmliyY7E8q7QYELBAAabWpy606JC9dTw2cEYm4MSYCH/Ijq5+A44mW1wwq3V6QOADAyI4ZytuBCOkrQ+T7qLDa+npHdRO5mZJMNu9inCYsxL0ZEcjqRFQOBngODb9oSJmxVT16FI6bdWRmf1xCBe9AGsG1NCBtqlSTvWWzpEp+IK1huEQE15zi0Z5GHZej5WOnieds3/wV/yE8Ak9/2ebCZFDm6V0UZZpD8QATcoc/HtlYYqzKOpIiyPcEbPPDeDJ0PYUOjGA4xSXGtIjdmXUGVXqdTGCvQ79ns/xtvmTm6/heFJviEzqUqY1KLej8qUem8rd/Jfb0LehPOBJxeEm4kkJHVxL+BMr709NGHvdmHgi7h/qRBweNg49YG1cqt7v3FtXEhOpVmmeyErKIGSrn/et6O5lHTJBxIf6wB7tjyrq+AoitsOF6M5Gm+GdnEGjUy09hOya7bz43XoqivTh4Eg3uluMSsa14Q+Dxd9IuDpwNVyuXdj7kOAWhqs5k5o8XJj4e6YZV+4sx6L5kJA834lHLqUZ4gGSw4aRFsNinYncRKwYmDmHJBvQFnL7K8JefbbCCGmsHGk5x+iTUmxNG1X3DTQtv9HFKQg5upLm0OTaxcShVt27cQ1FWwJvhHujck+e3G9kinpcN3W7OMOE54AgufATBtWNU1D5asD5gy6g2LSIdtRzF+lclSRtOhCAbhQB2BCTePt12d3usT2Yrnl13zbjg5g99Jyn2bk811auCdBgwPW/KS53gXbsetR+TP65gBsy6knt0wG529naIMRJgF6s2t0OMrJxhlXnmq4KvUCHrThkr",
      "x-shopbff-version": "2026042900",
      "x-shopee-language": "id",
      "x-sz-sdk-version": "1.12.39",
      cookie:
        "SPC_F=5qL9xuOW7wG76ZQfUys50z7ggx1oBcaS; REC_T_ID=ada272b5-a5a6-11f0-ac0e-aa12d3b9b69e; _QPWSDCXHZQA=debe7210-b707-4b0f-f1b2-81150f22f852; REC7iLP4Q=75267307-56be-4219-82f1-4dda99e683f9; SPC_CLIENTID=NXFMOXh1T1c3d0c3pycoltsfjwoczsja; language=id; ssr-tz=Asia/Jakarta; _sapid=2b65522dfccbba452e389e2f510ab7ce18c4163eadc9d9b95b801e82; csrftoken=cpfgRusDHrPMRCxob5bq1BTaiifwCxN1; SPC_IA=1; SPC_CDS_CHAT=0a44ac90-813a-47e5-a372-fe58dbcf65c7; SPC_SI=tnYnagAAAABBQWthYWNFZoqLNAAAAAAAMEN1cWRuczc=; SPC_ST=OTZ0WDB1Rjl6TXVKYXR5WnyXOiz+eBL62mr211us7/ssSfgrwUeKJWsQA9aOol2GEA+ym0ZmqE54+6gOilw5s3kUc3+91Ch7Wgv+wSOY4WmyH4z2b+03UyX7Yf2VrsWfiKX7WxaUQi5SOdbdF4OLZgfiG7JSG/1ppK7SkzmU0KUFBZ8rZx+Zf7j20jPVPwBGtbkt6ekb5vxFzU2VUJkXAA==.AGzydob+cR73pQ4ybbcak7JSUt20ZPWkuJtk6QTI42KU; SPC_U=36235597; SPC_EC=UmxNaGpDWXhGS0J6cGEzUdXrpcd41Bxcc9IX4Eog4pd81fjBvJ2U6lMQGF7JDpN5rv41aa0NBCEkEkfiTRLdr/Eb5vGW8NqbhVVtyiwsror/XefA3UxCRfVhiELhOEXwxQLZPk9YpXCMD6qI+ybMaUPby6AlZ5q4GNBhdjfMbUazd2e1C7Wzq+QC2e10ze3nOC67LrweSDoEOdoxisSDRA==.ACZb31twCr0Uo9MivP7osaK7jh3Z1nvXfi3VpSr0Cbj2; SPC_R_T_ID=vXWsdUBLUPTTJ3NDsTUT3wgfkLMCfRHEcJHuzO6xZynQX4k3DBQUYoH8iHH1Mk4h2AZOlhxLXjfnyqtFR/jtSFzZqqQEFQ6srUx8cWVnL0/NYKWSHgGHvtBiDMeYffkVNRJIP+8cvM7Q4T62JUMS4h0d6qywOh/ej2AQAk/ku6E=; SPC_R_T_IV=RkFHN2VsSm1valVrQ3JkUA==; SPC_T_ID=vXWsdUBLUPTTJ3NDsTUT3wgfkLMCfRHEcJHuzO6xZynQX4k3DBQUYoH8iHH1Mk4h2AZOlhxLXjfnyqtFR/jtSFzZqqQEFQ6srUx8cWVnL0/NYKWSHgGHvtBiDMeYffkVNRJIP+8cvM7Q4T62JUMS4h0d6qywOh/ej2AQAk/ku6E=; SPC_T_IV=RkFHN2VsSm1valVrQ3JkUA==; SPC_SEC_SI=v1-OHNGSzByZFpsSzFUeFJ1WoyUC40w/LyDnR2G8/Yc3s7a8I9ijXG59GqKJu1rZSeWEXSwtWFmdfwp+LDTQ/FGvCv3UU+fpJtEn0ozQkSdqSs=; AC_CERT_D=gqRjZGVrxHeFomtpuDE0MjUxOmNhcHRjaGFfY29va2llX2tleaJrdtEAAaRhbGdv0gAAAGSjZGVrwKJjdMRAAAAADIuMoXpgfbLg2vIC60fpVOLfZRKlV5ZfR9lIUiuFOKYtqqYoXpgK4bnsfkAcNUbyV3vNcNTgJXHGDgTEVqpjaXBoZXJ0ZXh0xQNAAAAADAp1fLKQhdTzuLPT0LXm/IzAdgu1cPfKL9hNC4+i090wm0w5HC7s8hO/lMcvsb7oG8XVHfGE8aegYEO1x4fRwomqIRKcpA42gxtuoidWjhnGBUChiXECPoQQx86Ot9KgfifyMghzBb8eE/HDfiv8KTG4GIlBEfXzTFRUN7tt7oeNohXTu+fWpwn+jxA4ttwxF/GWDnvJLE+7j9dfK49esRM/oOgW3aTbuKF1yj0Vdh7lgWx2TpZ0GM5ETI+FrcfOjmuD5BPfPd0H/pP1/Y+83TRjTSWPXG/itDR6I+Tm42b+1WsV+B1N0D3ckkB+8X7ZvdFRMPYbgGTSrwa+SeLgUX9PO9NNZs0dgo8RdpziCLluarvHDZyBNf0Lv4BQzxD5Cc9gmBmy6wQygasJLl2HYqfAjabV9BCFPd/T8Xc1XTLvFdNA1sV/lFdy+p/QXsKCxOJMgqQhuZL8C0QCwJEGrfpxyYT2Xxido2s6AsoI/eC6q1KYB97nGuKSVBprChwLOhVsUWFVlAN0MBVNHbVMQrt+k/jt+FycnIMP6HmVdnxcUuOa5aECLY3wj3Rk8rnrLdepYCqdyApMEVVHeuBbm4urk7fOvZwdnvQELhrFWhd5mcroTgVvK5Sb/khWSX5SWXkV+hVsYf6BAZ7YOj5tK2hUaPdWbABr8YPmlEKtu1kAFwZBf6ONkJrHNrCalQYv6LovTfomLnL9GX7rzZhjFZ8IocJ7K64lE2F8XIrVpua1B2VlS/YljiIVk/puGmarWPlZ9GrjZkMKWht02gv23BfchJXVY7Mn1DhKxA3rUZG0GWIAqY6uZscQ6rLpeXo7F7EA/G9Em6yO4IisDtYRbsUjIriQYggvZp1qKhr9qL60s0jxrpaGs35j2HRGYdnXKbdrNGunTXgqkIupWA/FYH6l0Ohvt7jlZNsN8Ib3+fcdieT0hJNqFqyQPBeIZD5nAmIlsVa2giUzclykZ3fDyP8MA6ncYF1J+RW2a6FvGEmyBReJO/RbeOtOXOspozCN+f8nWItCjUYk7ifb9yJDQb858xTmeHhajI5gIY224hdn30dCq9bjP9k5YNr0xnhWqdKf7S2teD8Q9h3j5A==; sense_sa_r=s",
      Referer: "https://shopee.co.id/minisoid",
    },
    body: '{"bundle":"shop_page_category_tab_main","shop_id":40847197,"limit":30,"offset":0,"upstream":"","sort_type":1,"item_card_use_scene":"category_product_list_popular","is_insert_new_arrival":false}',
    method: "POST",
  });

  const data = await response.json();
  fs.writeFileSync("seeders/shopee-raw.json", JSON.stringify(data, null, 2));
  console.log("✅ Saved!", data.data?.item_cards?.length ?? 0, "items");
})();
