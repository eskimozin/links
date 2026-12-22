import './index.css'
import PropTypes from "prop-types";
import {
  spotifyImg,
  twitchImg,
  discordImg,
  youtubeImg
} from '../../utils/images.js';

function Banner({title, subtitle, link, legend, linkName}) {
  let linkImg = <></>
  
  if (linkName.toLowerCase().includes("spotify")) {
    linkImg = <>&nbsp;<img src={spotifyImg} alt={"Logo do Spotify"} width={"16px"} height={"16px"}/></>
  } else if (linkName.toLowerCase().includes("twitch")) {
    linkImg = <>&nbsp;<img src={twitchImg} alt={"Logo da Twitch"} width={"16px"} height={"16px"}/></>
  } else if (linkName.toLowerCase().includes("discord")) {
    linkImg = <>&nbsp;<img src={discordImg} alt={"Logo do Discord"} width={"16px"} height={"16px"}/></>
  } else if (linkName.toLowerCase().includes("youtube")) {
    linkImg = <>&nbsp;<img src={youtubeImg} alt={"Logo do YouTube"} width={"16px"} height={"16px"}/></>
  }
  
  const renderText = (text) => {
    // Usa regex para encontrar todas as barras e as envolve em spans
    return text.split(/(\/)/).map((part, index) => {
      if (part === "/") {
        return <span key={index} style={{fontSize: 'inherit', fontFamily: "'Arial', sans-serif"}}>/</span>; // Adiciona uma key para o React
      }
      return part;
    });
  };
  
  return (
    // Display the banner only when the class "d-none" is not present
    <a href={link}
       className="text-decoration-none"
       target="_blank"
       rel="noreferrer noopener"
    >
      <section className="banner">
        <div><span className={"badge"}>OUT NOW</span></div>
        <h2 className={"title mb-0 text-balance"}>{renderText(title)}</h2>
        <h2 className={"title mt-1 emphasis fw-bold text-balance"}>{renderText(subtitle)}</h2>
        <p className={"description text-balance"}>
          {legend && legend?.trim() !== "-" ? (<><span className={"text-muted"}>{renderText(legend)}</span>{" "}</>) : ""}
          <span>{renderText(linkName)}</span>
          <span>{linkImg}</span>
        </p>
      </section>
    </a>
  )
}

Banner.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string.isRequired,
  link: PropTypes.string.isRequired,
  legend: PropTypes.string,
  linkName: PropTypes.string.isRequired
}

export {Banner}
