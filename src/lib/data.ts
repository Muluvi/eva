
import { type IconName } from "@/components/icons";

export const artistData = {
    tagline: "A Resonating Symphony of Resilience, Faith, and Musical Excellence",
    images: {
      profileId: "eva-1",
      additional: [
        "eva-2"
      ]
    },
    biography: {
        short: "Eva Nyangasi is a profoundly anointed gospel singer, songwriter, and worship leader whose music resonates with the spirit of praise and worship. Hailing from a deep-rooted Christian family, Eva's musical journey began at a tender age in her local church choir. It was there that her unique vocal gift was discovered and nurtured, setting her on a path to touch lives through her ministry.",
        journey: "With a voice that is both powerful and soothing, Eva has a remarkable ability to lead congregations into a deep, intimate experience with God. Her lyrics are drawn from scriptural truths and personal testimonies, creating songs that are not only melodious but also rich in meaning and spiritual depth.",
        music: "Over the years, Eva has released critically acclaimed albums and singles, earning her a dedicated following across the globe. Her commitment to her calling is evident in every performance, whether in a small church gathering or on a grand international stage. Eva's life and music are a testament to the enduring power of faith and the grace of God.",
        quote: "My mission is to spread the message of hope, love, and salvation through music, inspiring all to seek a closer relationship with Jesus Christ.",
        testimony: "Over the years, Eva has released several critically acclaimed albums and singles, earning her a dedicated following across the globe. Her commitment to her calling is evident in every performance, whether in a small church gathering or on a grand international stage. Eva's life and music are a testament to the enduring power of faith and the grace of God."
    },
    achievements: [],
    socialStats: [
        {
            name: 'YouTube',
            icon: 'Youtube' as IconName,
            stat: '2390',
            label: 'subscribers',
            secondaryStat: '395,000 total views',
            color: '#FF0000',
            gradientFrom: '#FF0000',
            gradientTo: '#CC0000',
            url: 'https://youtube.com/@evanyangasimusic'
        },
        {
            name: 'Spotify',
            icon: 'Spotify' as IconName,
            stat: '15000+',
            label: 'monthly listeners',
            secondaryStat: '5,000 followers',
            color: '#1DB954',
            gradientFrom: '#1DB954',
            gradientTo: '#1ed760',
            url: 'https://open.spotify.com/artist/YOUR_ARTIST_ID' 
        },
        {
            name: 'Instagram',
            icon: 'Instagram' as IconName,
            username: '@evanyangasimusic',
            stat: '91',
            label: 'followers',
            secondaryStat: '362 posts',
            tertiaryStat: '198 following',
            color: '#E1306C',
            gradientFrom: '#833ab4',
            gradientTo: '#fd1d1d',
            url: 'https://instagram.com/evanyangasimusic'
        },
        {
            name: 'Facebook',
            icon: 'Facebook' as IconName,
            stat: '4500',
            label: 'friends',
            secondaryStat: '3,500 posts',
            tertiaryStat: '4 mutual',
            color: '#1877F2',
            gradientFrom: '#1877F2',
            gradientTo: '#42B72A',
            url: 'https://facebook.com/evanyangasimusic'
        },
    ],
    streamingPlatforms: [
      { name: 'Spotify', url: 'https://open.spotify.com/album/2Khx0oRPE3h6VKjHN6ej0d', icon: 'Spotify' },
      { name: 'Apple Music', url: 'https://music.apple.com/us/album/beauty-for-ashes/1351878781', icon: 'Apple' },
      { name: 'SoundCloud', url: 'https://soundcloud.com/evanyangasi', icon: 'Soundcloud' },
      { name: 'YouTube', url: 'https://youtube.com/@evanyangasimusic', icon: 'Youtube' },
      { name: 'Mixcloud', url: 'https://www.mixcloud.com/evanyangasi/', icon: 'Mixcloud' as IconName },
    ],
    socialMedia: [
        { name: 'Instagram', url: 'https://instagram.com/evanyangasimusic', icon: 'Instagram' as IconName },
        { name: 'Tiktok', url: 'https://www.tiktok.com/@evanyangasimusic', icon: 'Tiktok' as IconName },
        { name: 'Facebook', url: 'https://facebook.com/evanyangasimusic', icon: 'Facebook' as IconName },
        { name: 'X', url: 'https://x.com/evanyangasi', icon: 'X' as IconName },
    ],
    discography: [
      {
        id: 'album-1',
        title: 'Beauty For Ashes',
        year: '2017',
        coverArtId: 'album-1',
        description: "Eva's debut studio album featuring 8 powerful tracks of worship and praise in both English and Swahili.",
        featuredTracks: [
            { id: '1r83CRbVBlgVhYC5hkkf3B', title: 'Yesu We' },
            { id: '4prbEN5bhnPsfOm5P14HH8', title: 'Mungu Yu Mwema' },
            { id: '2WV1u3QTAxpbWAuOwqvxwe', title: 'Beauty for Ashes' },
        ]
      },
    ],
    videos: [
        {
            id: 'VjxyMDtmWgg',
            title: 'MUNGU YU MWEMA',
            thumbnailUrl: 'https://img.youtube.com/vi/VjxyMDtmWgg/maxresdefault.jpg'
        },
        {
            id: 'wmtenin689Y',
            title: 'BEAUTY FOR ASHES',
            thumbnailUrl: 'https://img.youtube.com/vi/wmtenin689Y/maxresdefault.jpg'
        },
        {
            id: '4hDFP9vYjl4',
            title: 'YESU WE (LIVE)',
            thumbnailUrl: 'https://img.youtube.com/vi/4hDFP9vYjl4/maxresdefault.jpg'
        },
        {
            id: 'fFGvWgeHDzk',
            title: 'UMENIZUNGUKA',
            thumbnailUrl: 'https://img.youtube.com/vi/fFGvWgeHDzk/maxresdefault.jpg'
        },
        {
            id: 'gcBIZUwD1lI',
            title: 'YESU WE',
            thumbnailUrl: 'https://img.youtube.com/vi/gcBIZUwD1lI/maxresdefault.jpg'
        },
    ],
    services: [
        {
          icon: "Mic2",
          title: "Worship Leading",
          description: "Guiding congregations into powerful encounters with God's presence"
        },
        {
          icon: "HeartHandshake",
          title: "Evangelism",
          description: "Spreading the Gospel through music and personal testimony"
        },
        {
          icon: "Users",
          title: "Youth Ministry",
          description: "Inspiring the next generation to pursue faith and purpose"
        },
        {
          icon: "Church",
          title: "Church Services",
          description: "Leading worship in churches, conferences, festivals, and crusades"
        }
    ],
    performanceDetails: {
        languages: "English & Swahili",
        formats: "Solo performances, full band, worship team",
        venues: "Churches, conferences, festivals, crusades, and international stages",
        reach: "Kenya and international ministry"
    },
    contact: {
      booking: 'evanyangasi@gmail.com',
      press: 'evanyangasi@gmail.com',
      email: 'evanyangasi@gmail.com',
      phone: '+254 714 606 847',
      location: 'Kisumu, Kenya'
    }
};

export const allSocials = [
    ...artistData.streamingPlatforms,
    ...artistData.socialMedia,
];
