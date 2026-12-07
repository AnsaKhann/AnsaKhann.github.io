// Copied from the Google Business Profile (sorted by Newest) on 7 December 2026.
// This is a snapshot, not a live feed: add new reviews at the top when they come in.
export const reviewSources = {
  checkedOn: "7 December 2026",
  google: {
    url: "https://maps.app.goo.gl/Zn9xq5vxg7qYB4429",
    // Stable Google Maps link for the Business Profile, used in structured data (sameAs / hasMap).
    profileUrl: "https://www.google.com/maps?cid=7487604982753808883",
    // Google's feature ID for the Business Profile; together with a review ID it opens that one review.
    featureId: "0x0:0x67e9510f8f7c51f3",
    rating: "4.9",
    count: 55
  },
  checkatrade: {
    url: "https://www.checkatrade.com/trades/usmansrepairs",
    profileName: "Usmans Repairs",
    headline: "Over 200 reviews on Checkatrade"
  },
  customerMilestone: "Nearly 5,000 happy customers"
} as const;

export interface GoogleReview {
  author: string;
  /** Google's review ID (the data-review-id on the review in Google Maps). */
  id: string;
  stars: 1 | 2 | 3 | 4 | 5;
  /**
   * Month the review was posted, as YYYY-MM. Google only shows relative dates ("3 months ago"),
   * so this is approximate. Left out for reviews Google lists as "a year ago" or older.
   */
  date?: string;
  text: string;
}

/** Opens the single review on Google Maps, like the link from its Share button. */
export const googleReviewUrl = (review: Pick<GoogleReview, "id">) =>
  `https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1s${review.id}!2m1!1s${reviewSources.google.featureId}`;

const reviews: GoogleReview[] = [
  { author: "Vicki Portanier", id: "Ci9DQUlRQUNvZENodHljRjlvT2tGeWJVNHlWMVJLTmxselpYWlhhMEp4TlZGNGJXYxAB", stars: 5, date: "2026-12", text: "Very efficient . Resolved the problem with our cooker hobb and left all tidy . Very happy with the service ." },
  { author: "CAROLINE LAYCOCK", id: "Ci9DQUlRQUNvZENodHljRjlvT2tRd1QyVlRjbFpsWDBwVExXVjJla1JyYnpoSE5FRRAB", stars: 5, date: "2026-11", text: "Super service - fast, efficient and friendly. Always finds the smartest solution and reasonable rates. Thank you for helping us with sorting out a blocked pipe in our washing machine." },
  { author: "Vin Chumber", id: "Ci9DQUlRQUNvZENodHljRjlvT25FMGNVUTFOWEpwVkc5MFkyTnRZamgxTjI1MlgxRRAB", stars: 5, date: "2026-10", text: "Always delighted with the service, professionalism and fair pricing. Our default handyman and team - thank you for great service!" },
  { author: "Jean Ajin MBE", id: "Ci9DQUlRQUNvZENodHljRjlvT2pCNU4ySldhRkZIUlRkc1ltOWtVR001V0Rsd05FRRAB", stars: 5, date: "2026-09", text: "My oven needed a top plate over the elements fixed as was falling.\nWithin minutes of my call I had an appointment fixed for the repair. Could have had it later that day. Excellent service and Usemans is a very pleasant man. Thank you" },
  { author: "Irene Yalias", id: "Ci9DQUlRQUNvZENodHljRjlvT21wR1ZWVnJZbXR3ZEZkdFRUbENNelJYVEhSVmMzYxAB", stars: 5, date: "2026-09", text: "Efficient and professional service provided by engineer Wasim today. The washing machine was fixed promptly with no delays in obtaining parts. Highly recommend contacting Appliance Repairs for all your appliance needs." },
  { author: "Geraldine Bonner", id: "Ci9DQUlRQUNvZENodHljRjlvT2pWalpWQnlWRWN0VUZSVFlYTkRaVWRXWTI5WGRHYxAB", stars: 5, date: "2026-09", text: "Great service, quick response, good price, lovely polite man, would definitely recommend 👍" },
  { author: "Tom Tilling", id: "Ci9DQUlRQUNvZENodHljRjlvT2pNNWNFcG5URE5pZEZjMlYxRkJlblZIY0RkU1pXYxAB", stars: 5, date: "2026-09", text: "Usman was amazing. He fixed my dishwasher for a very reasonable price when I thought I would have to purchase a new one. He fitted me in on the same day and arrived on time. I would highly recommend." },
  { author: "Alec Mackenzie", id: "Ci9DQUlRQUNvZENodHljRjlvT21zM1pubHNNbGRoVFhWWGNuRkdjbTFhV1dST2FVRRAB", stars: 5, date: "2026-09", text: "The Ask Appliance Repairs engineer, Wasim, was prompt and efficient in his work. He explained what the issue was and fixed it quickly. He was honest and communicative. I would trust to do another job for us and recommend to friends." },
  { author: "FH Javaid", id: "Ci9DQUlRQUNvZENodHljRjlvT2xkUldXeE9NVEJuVjFaelRucFNVVEEyYW1aeGVYYxAB", stars: 5, date: "2026-08", text: "A problem with my fridge had me looking for a reliable appliance engineer, and I came upon Usman’s listing. Whilst he was at my place, I asked him to look at why my oven kept tripping the lights. Usman could have worked on the fridge and charged me for it, but he realised there was nothing mechanically wrong with it. By changing the thermostat, the issue was rapidly resolved, and there was no charge . With regard to the oven, Usman was quick to remove the oven and diagnose the problem, and complete a repair. He was courteous, communicative and knowledgeable. His pricing is fair and transparent too. In particular I found his approach very ethical. Highly recommend." },
  { author: "Charlotte Parker", id: "Ci9DQUlRQUNvZENodHljRjlvT25adlNGUkxTV0pSZUhSYWFsVndhVTF1UmpKR2ExRRAB", stars: 5, date: "2026-08", text: "Superrb service I called Checkatrade, got an answer in minutes and called within the hour. A 9 yr old washing machine fixed on a Sunday afternoon. Waseem took it apart and worked through the systems to find thd fault and repair. Beyond amazig service and exppertise. Thank you." },
  { author: "Stephen Kendall", id: "Ci9DQUlRQUNvZENodHljRjlvT2paR05HWXlaWEJ5TUdkTFlYZEJaV05vUzBoMVFrRRAB", stars: 5, date: "2026-08", text: "I had reported a problem with our washing machine, Wasim,politely asked if he could come round as he was nearby and it was 7.30pm on a Friday.\n30 minutes later,Machine fixed.Very clean and efficient. Very pleased with the service" },
  { author: "Hashim Mukhtar", id: "Ci9DQUlRQUNvZENodHljRjlvT2xaWlZERm1UMjFhWVVvM2J6Y3dNV3R1Y3kxSloyYxAB", stars: 5, date: "2026-07", text: "Very professional, patient, polite and efficient service.\nCompetent top notch technician." },
  { author: "S ijaz", id: "Ci9DQUlRQUNvZENodHljRjlvT2tWQ2NGSktjR0o0Ulhkbk4zZHphM2RFWjBVeU9XYxAB", stars: 5, date: "2026-07", text: "Did a great job for me repairing a washing machine. Great communication throughout and good pricing. Thanks again." },
  { author: "Devi Santhosh", id: "Ci9DQUlRQUNvZENodHljRjlvT2xwQlJXc3hUVEZvWmxOU01HRm1jMHhtZVZKbVJIYxAB", stars: 5, date: "2026-07", text: "Usman had come in to service and repair our washing machine, and he did a thorough job fixing the errors that were showing up. Reasonable pricing and speedy response. Would highly recommend if you are looking for appliance repair in and around Reading or Caversham." },
  { author: "Ayaz Hussain", id: "Ci9DQUlRQUNvZENodHljRjlvT25sb2VFeHRla1pqZEdreGRFVlNVVXAzWlRKMGVtYxAB", stars: 5, date: "2026-07", text: "Incredibly fast, 24 hour turnaround from getting in touch to full solution and a working washing machine again. Thankful for the team for their full professionalism and excellent service" },
  { author: "Zahid Akram", id: "Ci9DQUlRQUNvZENodHljRjlvT205NU1rNU1jRlo1YTIxRVVrMU1aM1l0TTNsTk1IYxAB", stars: 5, date: "2026-07", text: "I used this company to install a gas hob at one of my properties and to fix a gas hob in another. Professional and courteous throughout, competitive pricing and incredibly polite. I would genuinely recommend this company and will definitely be using them in the future." },
  { author: "Georgina A J Rivers", id: "Ci9DQUlRQUNvZENodHljRjlvT25kTVQwaFhaSGxxWVhaTkxWZEJPRkZ2VjFGdlIxRRAB", stars: 5, date: "2026-07", text: "I called Usman to repair our oven, and he came out the very same day. His call-out fee was very reasonable, and he was upfront about the labour costs from the start, which I really appreciated.\nHe had a replacement heating element with him and quickly identified the fault. Unfortunately, when the original element had blown, it had also caused damage to other components. One of the required parts was extremely difficult to source, and without it our oven would have been beyond repair.\nUsman went above and beyond, spending a considerable amount of time searching for a suitable replacement. After several days, he managed to find a part that he believed might fit. He took the initiative to order it, and thankfully it worked perfectly, allowing him to fully repair our oven.\nWithout his persistence and dedication, we would have had no choice but to replace the entire appliance. It's clear that Usman genuinely cares about helping people and repairing appliances wherever possible, rather than simply recommending costly replacements.\nHe was professional, efficient, honest, and determined to find a solution. I would highly recommend him to anyone needing appliance repairs and would not hesitate to use his services again in the future." },
  { author: "sameer khan", id: "Ci9DQUlRQUNvZENodHljRjlvT25SdloxOUlkRzFrUVRoVWJHUndWMmh0TUZGelZXYxAB", stars: 5, date: "2026-06", text: "Excellent service, helped me with washing machine repair which would have cost me £150 call out fee from Indesit" },
  { author: "Natalie Baker", id: "Ci9DQUlRQUNvZENodHljRjlvT21WWVNEYzJUVkZ1WTNjNWFXMDNjVlk0WlZWdU0xRRAB", stars: 5, date: "2026-06", text: "Usman was with us within an hour and able to repair our oven straightaway without any fuss. He was polite, friendly and very efficient. Would 100% recommend and wouldn’t hesitate to use him again. Thanks Usman for your excellent service." },
  { author: "Prestige VIP", id: "Ci9DQUlRQUNvZENodHljRjlvT2tKRFlWZHpiSGcwZDIxRFpYWmxhaTFDVldNMmIxRRAB", stars: 5, date: "2026-06", text: "Usman is a great professional who did an excellent job and made our life much easier by fixing our washing machine. A true gentleman and an absolute diamond.\nWe really appreciate all your help and wish you all the best.\nHighly recommended — polite, professional, and very reliable." },
  { author: "Tianna L O", id: "Ci9DQUlRQUNvZENodHljRjlvT25WRVgwazFkMlJ2WVZWck1rWmxXVVZ1YmxWdFMzYxAB", stars: 5, date: "2026-05", text: "I saw Usman today who came and fixed my washing machine. Very fast, communication very well and also very positive man. He also came out with 30minutes ! I have nothing to complain about !" },
  { author: "Pamela Perillo", id: "Ci9DQUlRQUNvZENodHljRjlvT2trMlRuaGZSRWRxU2t4MVJuUnhWM2xXVkZCSmRVRRAB", stars: 5, date: "2026-05", text: "Spot on!!!\nTop quality service…\nGood services prices and also very flexible in case you need in emergency!!\nI will definitely recommend !\nYou won’t be disappointed" },
  { author: "Mohammed Zishan", id: "Ci9DQUlRQUNvZENodHljRjlvT25STGVXRnZXRFV6Vm1SSlNXOU1ReTF2T1dRdE5XYxAB", stars: 5, date: "2026-05", text: "highly recommend Ask Appliance Repairs Ltd for oven repairs. Our electric oven stopped heating up, and I was worried I’d need a brand-new unit. The engineer, [usman], arrived on time, was very polite, and quickly diagnosed the issue as a broken heating elemant. The part was ordered straight away and he arrived for fixing the part as promised.The pricing was transparent and reasonable. Friendly, professional, and knowledgeable—I will definitely use them again.\"" },
  { author: "Yucci", id: "Ci9DQUlRQUNvZENodHljRjlvT25ScFpuRXdkV2h3ZWpKS1VWSm5VR1EyYWpRNE4yYxAB", stars: 5, date: "2026-04", text: "Usman and Co were absolutely brilliant. Had an issue with the washing machine not spinning nor draining. Took them 20 minutes to diagnose the problem and to completely fix the issue. Many thanks to Usman and team for your excellence." },
  { author: "Laura Shone", id: "Ci9DQUlRQUNvZENodHljRjlvT25NMFNXcEtPRkZHZG1wTVRuZGFMVEJ1YWtGeGRrRRAB", stars: 5, date: "2026-04", text: "Incredible service from Usman. He went over and beyond to fix our washing machine. Would highly recommend to anyone." },
  { author: "Lou R", id: "Ci9DQUlRQUNvZENodHljRjlvT2pSUE1GcGpSVjlTYkVsVVptcDFkakpIY210VFZIYxAB", stars: 5, date: "2026-04", text: "Fast repair of broken oven not heating up, it turned out to be a difficult job as the screws had rusted over but Usman persisted and got the job done! Thank you." },
  { author: "Izzy Souster", id: "Ci9DQUlRQUNvZENodHljRjlvT21FM2JHdDBaMFJMVFhrelYwZGZUR05SUjNvdGMyYxAB", stars: 5, date: "2026-04", text: "Usman identified the problem and fixed it very quickly! Saved us buying a new machine. And a nice guy. Thanks Usman" },
  { author: "Prakash Sharma", id: "Ci9DQUlRQUNvZENodHljRjlvT2t4aU4wUmxYMVp1ZWtkNmNFNHRjVXR4VjA4MlNIYxAB", stars: 5, date: "2026-03", text: "Muhammad is very polite and professional. I asked him about a blockage in a washing machine in the evening and he was able to come round and fix it first thing the next morning. He is very fast and efficient, with same day service and a good rate. Highly recommended ." },
  { author: "Frank Ferrett", id: "Ci9DQUlRQUNvZENodHljRjlvT25abFkwOWhSelZhTVRSV2JsbEJialpLWWs5TlEyYxAB", stars: 5, date: "2026-02", text: "Great service and they corrected another company's mistake" },
  { author: "Moni Dixit", id: "Ci9DQUlRQUNvZENodHljRjlvT2s1cVpUVkdTQzFpWm10UlpXMU1hamRHY2pRMlVGRRAB", stars: 5, date: "2026-02", text: "Honest and reliable professionals" },
  { author: "Jodie Cummings", id: "Ci9DQUlRQUNvZENodHljRjlvT2paRFduSkNhSEZGVWtaMFgxUlFNR1I2WkdrNWJYYxAB", stars: 5, date: "2026-02", text: "Thease two guys are the nicest people I have met they really help me with fixing my washing machine and they are very understanding would recommend them anytime" },
  { author: "Alan Goodall", id: "Ci9DQUlRQUNvZENodHljRjlvT2xKNldHSlFSVGRtZVhaTlVrb3dRMFo2TUVwd2JrRRAB", stars: 5, date: "2026-02", text: "Contacted via Checkatrade.com. Arrived quickly and accurately diagnosed the problem with the washing machine. Ordered the part on a Saturday, it arrived on Tuesday and was fitted the same day. Reasonable cost for a high quality job." },
  { author: "Angel Limbu", id: "Ci9DQUlRQUNvZENodHljRjlvT2xoRGRuWjVabTFFZHkxUmVFMVFMV2hLV1ZoWE5sRRAB", stars: 5, date: "2026-02", text: "Friendly reliable staff, who work efficiently and offer fair prices. Have used their services for multiple jobs and would definitely recommend." },
  { author: "Danielle Wilson", id: "Ci9DQUlRQUNvZENodHljRjlvT21WVldrdEllVlZhVTFoMU1UQnVaM2xmV0RjME5XYxAB", stars: 5, date: "2026-01", text: "Usman is really responsive, came out very quickly, advised on parts and fixed my machine very quickly, very happy with this service! Thank you." },
  { author: "Rahul Pathak", id: "Ci9DQUlRQUNvZENodHljRjlvT20xWE16RXpVVWcwTmxodFptUm9ibk15WlRCRFYxRRAB", stars: 5, date: "2026-01", text: "Usman was able to complete the job on time and extended his help for another side gig ! A job well done 🙏" },
  { author: "Sung Min Jung", id: "Ci9DQUlRQUNvZENodHljRjlvT25ZeVVWSnpNbEpSWkhvMU1saDNXVTFmVVMxMVJtYxAB", stars: 5, date: "2026-01", text: "Excellent service from Wasim. Would easily recommend!" },
  { author: "Leago Moroke", id: "Ci9DQUlRQUNvZENodHljRjlvT2xadFlrRnpWMjh6WDJ4NU4yeDZOVmxuZWxSRGNFRRAB", stars: 5, text: "Usman really helped me with my washing machine, I can now do my laundry, thank you" },
  { author: "Vikas Sindwani", id: "Ci9DQUlRQUNvZENodHljRjlvT2prMlRFTmFXVkUyVlc4MVpteERWMDFOVkVFM1ZHYxAB", stars: 5, text: "Usman is very honest and talented . He did my washing machine repair in a short amount of time and is very reasonable with pricing . I highly recommend" },
  { author: "Catherine Jones", id: "Ci9DQUlRQUNvZENodHljRjlvT21GaFJGTlBZVVYwUVhsd1NtVnVibWxpYW5saU1YYxAB", stars: 5, text: "Thank you SO much! Super fast, super thorough, and I’m super grateful!\nVery knowledgeable and respectful in my home. Highly recommend Usmans Repairs 🙏" },
  { author: "Caroline W Kamara", id: "Ci9DQUlRQUNvZENodHljRjlvT2pOVVJUTXhiVFJRV1VKSVNXaG1jbk0yYW5oV01WRRAB", stars: 5, text: "Usman's mechanical engineering skills are exemplary. He is reliable and honest. He sorted out my washing machine and fridge repairs at a very reasonable charge; saving me the cost of buying new appliances." },
  { author: "Stephen Bratby", id: "Ci9DQUlRQUNvZENodHljRjlvT2tKU1ZsTlNRMVJXY0VkbFl6azRObkZ6TjFSSFZYYxAB", stars: 5, text: "Excellent, friendly service at a good price. Highly recommended." },
  { author: "Mohammed", id: "Ci9DQUlRQUNvZENodHljRjlvT2sxNFIxUkhWMHA1YmpsWWJHRTFRV3hoYlZoaFdsRRAB", stars: 5, text: "Usman arrived promptly and was expertly able to fix the broken drum paddle in the washing machine." },
  { author: "Ife schnight", id: "Ci9DQUlRQUNvZENodHljRjlvT2pnd2VsVndWMDkwZWtoTU9HWlFhSEZWWDFKZk9FRRAB", stars: 5, text: "Would definitely recommend again.\nUsman validated my appliance was safe and fixed. Worked on a Sunday! 5 stars 🤩" },
  { author: "AMIT KALEL", id: "Ci9DQUlRQUNvZENodHljRjlvT21NeVMzQjRUMlIwVTJWb2VFbElaRFl3TlUxTlVVRRAB", stars: 5, text: "Usman arrived promptly at the scheduled time and quickly identified the issue — the door lock switch had simply fallen inside. He fixed it immediately and only charged the visiting fee. Very polite, professional, and efficient service. Highly recommended!" },
  { author: "umer zaidi", id: "Ci9DQUlRQUNvZENodHljRjlvT2xGR2FHSk1ZMEZSTlhoQ1dXSlRiM1V5YTFaS2VYYxAB", stars: 5, text: "Usman repaired my tumble dryer quickly and professionally. He arrived on time, diagnosed the problem straight away, and had all the tools and parts needed to fix it. The dryer works perfectly now! He was friendly, honest about the cost, and really knows his stuff. I’d definitely recommend Usman to anyone who needs appliance repairs." },
  { author: "Ram Oya Ran", id: "Ci9DQUlRQUNvZENodHljRjlvT2tSZloyaHNNR3g0TmpaaWFuTkJXbWd4VWpCTFFtYxAB", stars: 5, text: "Usman and his team were super efficient and quick. They made sure my washing machine was back working quickly and were able to diagnose and fix the issue. Very happy customer." },
  { author: "Riccardo Susio", id: "Ci9DQUlRQUNvZENodHljRjlvT2tsRVJtVkhjMGcxZGpSdVZrTnNVV2x3T1RsS1MwRRAB", stars: 5, text: "I contacted Usman to carry out a repair on one of our kitchen appliances, and I have to say—he was excellent. He methodically worked through the issues, clearly explained the problem, and described how he would repair it. Once the appliance was fixed, he rebuilt it and returned it to its original position. His work was outstanding, and I would absolutely recommend him.\nRegards\nRic" },
  { author: "S KB", id: "Ci9DQUlRQUNvZENodHljRjlvT2pKaWRFaG5PR2xTYlhkTlNHcHdjMHhtZDFwTWRFRRAB", stars: 5, text: "Highly recommended, very polite, very competent guy. Came and diagnosed the problem with a Bosch steam oven, ordered parts, came back at the weekend to repair. Charged what was quoted (not 2 visits) and the parts cost was in the middle of the range given at the start. Will definitely use again." },
  { author: "Paul Deane", id: "Ci9DQUlRQUNvZENodHljRjlvT20xRlluVklZVlU1V2xGNWFsaHRNRnBzVEZoeFRVRRAB", stars: 5, text: "Very quick response and diagnosed the problem straight away." },
  { author: "Yufei LIU", id: "Ci9DQUlRQUNvZENodHljRjlvT2w5ekxTMHphbkpQVW1aZmJFbzVZVE5IWXpCSVVXYxAB", stars: 5, text: "He came quickly, fixed the dishwasher professionally, and was very friendly throughout. Highly recommended!" },
  { author: "Luciano Martins-Tosta", id: "Ci9DQUlRQUNvZENodHljRjlvT2pCVGFIcE1ZVjlDYlU0elRXWjFjVGgxVG10elpFRRAB", stars: 5, text: "Excellent service and very friendly engineer. I’m very happy with the result." },
  { author: "kiran erasmus", id: "Ci9DQUlRQUNvZENodHljRjlvT21sb05EZDVaVFZYZUVGaFNEZDBhVTFVYkZOMlZVRRAB", stars: 5, text: "Very reliable and helpful person.. Needed my hob on my Bosch electric cooker repaired. Did it on the same day. No hesitation in recommending him." }
];

/** Five-star reviews only, newest first. Reviews without a month (over a year old) keep their order at the end. */
export const fiveStarReviews = reviews
  .filter((review) => review.stars === 5)
  .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));

export const reviewInitials = (author: string) =>
  author
    .split(/\s+/)
    .filter((part) => /^[\p{L}]/u.test(part))
    .map((part) => part[0].toUpperCase())
    .slice(0, 2)
    .join("") || author.slice(0, 1).toUpperCase();

export const reviewDateLabel = (review: Pick<GoogleReview, "date">) => {
  if (!review.date) return "2025 or earlier";
  const [year, month] = review.date.split("-").map(Number);
  return new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(year, month - 1, 1))
  );
};
