const sections = [
  {
    title: "Onde as lives acontecem?",
    legend: "Na Twitch, KICK e Youtube. Escolha a plataforma de sua preferência e curta a live!",
    // legend: "Na KICK. Entre no nosso Discord e seja notificado sempre que tiver live!",
    className: "general-list",
    link: "https://kick.com/eskimozin",
    img: "./img/kick.svg",
    listItems: [
      {
        order: 1,
        visible: true,
        supportMultistream: true,
        name: "twitch.tv/eskimozin",
        link: "https://www.twitch.tv/eskimozin",
        img: "./img/twitch.jpg",
        alt: "Logo da Twitch",
        title: "Twitch"
      },
      {
        order: 2,
        visible: true,
        supportMultistream: true,
        name: "kick.com/eskimozin",
        link: "https://kick.com/eskimozin",
        img: "./img/kick.svg",
        imgStyle: "w-100",
        alt: "Logo da Kick",
        title: "Kick"
      },
      {
        order: 4,
        visible: true,
        supportMultistream: true,
        name: "youtube.com/@eskimozinlives/live",
        link: "https://www.youtube.com/@eskimozinlives/live",
        img: "./img/youtube.jpg",
        imgStyle: "w-100",
        alt: "Logo do Youtube",
        title: "Youtube"
      },
      {
        order: 4,
        visible: false,
        name: "entre no nosso discord",
        link: "https://discord.com/invite/fSzDQkBxcf",
        img: "./img/discord.png",
        imgStyle: "w-100 rounded-1",
        alt: "Logo do Discord",
        title: "Discord"
      },
    ]
  },
]

export {sections}
